"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const grpc = __importStar(require("@grpc/grpc-js"));
const protoLoader = __importStar(require("@grpc/proto-loader"));
const packageDef = protoLoader.loadSync("a.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef);
// Access package
const taskPackage = grpcObject.task;
// 👉 Extract service definition
const taskService = taskPackage.TaskService;
// ----------------------
// Handler (ONLY GetTask)
// ----------------------
const getTaskHandler = (call, callback) => {
    const id = call.request.id;
    // TODO: replace with DB later
    const task = {
        id: id,
        title: "Sample Task",
    };
    callback(null, task);
};
// ----------------------
// Create server
// ----------------------
const server = new grpc.Server();
// Attach service
server.addService(taskService.service, {
    GetTask: getTaskHandler,
    // TODO: add CreateTask
    // TODO: add ListTasks
});
// Start server
server.bindAsync("0.0.0.0:50051", grpc.ServerCredentials.createInsecure(), () => {
    console.log("🚀 gRPC server running on port 50051");
    server.start();
});
//# sourceMappingURL=index.js.map