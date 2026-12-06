import * as http from 'http'
import * as os from 'os'
import morgan from 'morgan'
import helmet from 'helmet';
import cors from 'cors'
import { Logging } from '@enjoys/express-utils/logger';
import { blue } from 'colorette';
import cookieParser from 'cookie-parser';
import { createHandlers } from '@enjoys/exception';
import { InitSocketConnection } from './services/socket';
import { attachLSPWebSocket } from './services/socket/lsp-websocket';
import { RouteResolver } from '@enjoys/express-utils/routes-resolver';
import express, { Application, NextFunction, Response, Request } from 'express'
import fileUpload from 'express-fileupload';
import ApiRoutes from './routes/web'
import { ApplyMiddleware } from './middlewares/all.middlewares';
import { __CONFIG__ } from './utils/constant';
import { createMcpRouter } from './services/mcp';
import { codeiumService } from './services/codeium';
import { keepAliveService } from './services/keepalive';
Logging.setLocalAppName("TERMINUS");
const { ExceptionHandler, UnhandledRoutes } = createHandlers();

class AppServer {
    static App: Application = express();
    static PORT: number = __CONFIG__.PORT;

    constructor() {
        AppServer.App.use(ApplyMiddleware("setHeaders"));
        this.ApplyConfiguration();
        this.RegisterRoutes();
        this.ExceptionHandler();
        this.GracefulShutdown()
    }

    /**
     * Applies the necessary configurations to the AppServer.
     *
     * No parameters.
     * 
     * @return {void} This function does not return anything.
     */
    private ApplyConfiguration() {
        Logging.dev("Applying Express Server Configurations")
        AppServer.App.use(helmet());
        AppServer.App.disable('x-powered-by');
        AppServer.App.use(morgan("dev"));
        AppServer.App.use(cookieParser());
        const allowedOrigins = __CONFIG__.FRONTEND_URL;
        AppServer.App.use(cors({
            origin: (origin, callback) => {
                if (!origin || allowedOrigins.includes(origin)) {
                    callback(null, origin || true);
                } else {
                    callback(null, false);
                }
            },
            optionsSuccessStatus: 200,
            methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
            allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "Authorization", "Sessionid", "x-app-version", "x-app-name", "x-api-key", "Cache-Control"],
            exposedHeaders: ["Content-Disposition"],
            credentials: true
        }));
        AppServer.App.use(express.json({ limit: __CONFIG__.BODY_LIMIT }));
        AppServer.App.use(fileUpload({
            useTempFiles: true,
            tempFileDir: os.tmpdir(),
        }));
        AppServer.App.set('timeout', 0)
        AppServer.App.use(express.urlencoded({ extended: false, limit: __CONFIG__.BODY_LIMIT }));
    }
    private RegisterRoutes() {
        Logging.dev("Registering Routes")
        Logging.dev("Routes Registered")
        AppServer.App.use("/mcp", createMcpRouter());
        AppServer.App.use(ApiRoutes);
        AppServer.App.use(UnhandledRoutes);
        RouteResolver.Mapper(AppServer.App as any, { listEndpoints: true, })
    }
    /**
        * ExceptionHandler function.
        *
        * @param {Error} err - The error that occurred.
        * @param {Request} req - The request object.
        * @param {Response} res - The response object.
        * @param {NextFunction} next - The next function to call.
        * @return {void} There is no return value.
        */

    private ExceptionHandler() {
        Logging.dev("Exception Handler Initiated")
        AppServer.App.use((err: Error, req: Request, res: Response, next: NextFunction) => {
            if (err) {
                Logging.dev(err.message, "error")
                if ((err as any).type === "entity.too.large" || (err as any).status === 413) {
                    res.status(413).json({
                        success: false,
                        status: 413,
                        type: err.name || "PayloadTooLargeError",
                        message: err.message || "request entity too large",
                    });
                    return;
                }
                return ExceptionHandler(err, req, res, next); // handler error and send response
            }
            next(); // call when no err found
        });

    }
    private InitServer() {
        const server = http.createServer(AppServer.App).listen(AppServer.PORT, () => {
            console.log(blue(`Application Started Successfully on  http://localhost:${AppServer.PORT}`),)
        })
        InitSocketConnection(server)
        attachLSPWebSocket(server, "/lsp")


        server.on('close', () => {
            this.CloseServer(server)
        })
        server.on('error', (err: any) => {
            if (err.code === 'EADDRINUSE') {
                Logging.dev(`Address in use, retrying on port ${AppServer.PORT}`, "error");
            } else {
                console.log(`server.listen ERROR: ${err.code}`);
            }
        })
    }
    /**
        * Initializes the application. 
    */
    InitializeApplication() {
        Logging.dev("Application Dependencies Injected")
        try {

            this.InitServer()
            // Spawn the Codeium companion (download → launch → port discovery).
            // Failures land in a degraded state, they never block server startup.
            void codeiumService.init()
            // Keep the Render LSP hub warm so it doesn't idle-spin-down.
            keepAliveService.start()
            return AppServer.App

        } catch (error: any) {
            Logging.dev(error.message, "error")
        }
    }
    private GracefulShutdown() {
        process.on('SIGINT', () => {
            Logging.dev("Manually Shutting Down", "notice")

            keepAliveService.stop()
            void codeiumService.shutdown().finally(() => process.exit(1));
        })
        process.on('SIGTERM', () => {
            Logging.dev("Error Occured", "error")

            keepAliveService.stop()
            void codeiumService.shutdown().finally(() => process.exit(1));
        })
        process.on('uncaughtException', (err, origin) => {
            Logging.dev(`Uncaught Exception ${err.name} ` + err.message + err.stack, "error")
            Logging.dev(`Origin Of Error ${origin} `, "error")

        });
        process.on('unhandledRejection', (reason, promise) => {
            Logging.dev(`Unhandled Rejection at ${promise}, reason: ${reason}`, "error")
        });
    }

    /**
    * Closes the given server and exits the process.
    *
    * @param {http.Server} server - The server to be closed.
    */
    private CloseServer(server: http.Server) {
        server.close(() => process.exit(1));
    }
}
export const bootstrap = { AppServer: new AppServer(), express }