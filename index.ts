import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("a.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef) as any;

// Access package
const taskPackage = grpcObject.task;

// 👉 Extract service definition
const taskService = taskPackage.TaskService;

// ----------------------
// Handler (ONLY GetTask)
// ----------------------
const getTaskHandler = (call: any, callback: any) => {
    console.log(call.request);
    console.log(callback)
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
server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("🚀 gRPC server running on port 50051");
    server.start();
  }
);