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
exports.getPrismaClientClass = getPrismaClientClass;
const runtime = __importStar(require("@prisma/client/runtime/client"));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.10.1",
    "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
    "activeProvider": "postgresql",
    "inlineSchema": "generator client {\n  provider = \"prisma-client\"\n  output   = \"../generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nmodel Cancha {\n  id         Int       @id @default(autoincrement())\n  nombre     String\n  deporte    String\n  precioHora Float\n  reservas   Reserva[]\n}\n\nmodel Reserva {\n  id         Int    @id @default(autoincrement())\n  cliente    String\n  fecha      String\n  horaInicio Int\n  duracion   Int\n  canchaId   Int\n  cancha     Cancha @relation(fields: [canchaId], references: [id], onDelete: Cascade)\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Cancha\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"nombre\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"deporte\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"precioHora\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"reservas\",\"kind\":\"object\",\"type\":\"Reserva\",\"relationName\":\"CanchaToReserva\"}],\"dbName\":null,\"schema\":null},\"Reserva\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"cliente\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"fecha\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"horaInicio\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"duracion\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"canchaId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"cancha\",\"kind\":\"object\",\"type\":\"Cancha\",\"relationName\":\"CanchaToReserva\"}],\"dbName\":null,\"schema\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"orderBy\",\"cursor\",\"cancha\",\"reservas\",\"_count\",\"Cancha.findUnique\",\"Cancha.findUniqueOrThrow\",\"Cancha.findFirst\",\"Cancha.findFirstOrThrow\",\"Cancha.findMany\",\"data\",\"Cancha.createOne\",\"Cancha.createMany\",\"Cancha.createManyAndReturn\",\"Cancha.updateOne\",\"Cancha.updateMany\",\"Cancha.updateManyAndReturn\",\"create\",\"update\",\"Cancha.upsertOne\",\"Cancha.deleteOne\",\"Cancha.deleteMany\",\"having\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Cancha.groupBy\",\"Cancha.aggregate\",\"Reserva.findUnique\",\"Reserva.findUniqueOrThrow\",\"Reserva.findFirst\",\"Reserva.findFirstOrThrow\",\"Reserva.findMany\",\"Reserva.createOne\",\"Reserva.createMany\",\"Reserva.createManyAndReturn\",\"Reserva.updateOne\",\"Reserva.updateMany\",\"Reserva.updateManyAndReturn\",\"Reserva.upsertOne\",\"Reserva.deleteOne\",\"Reserva.deleteMany\",\"Reserva.groupBy\",\"Reserva.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"cliente\",\"fecha\",\"horaInicio\",\"duracion\",\"canchaId\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"contains\",\"startsWith\",\"endsWith\",\"not\",\"nombre\",\"deporte\",\"precioHora\",\"every\",\"some\",\"none\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"createMany\",\"set\",\"disconnect\",\"delete\",\"connect\",\"updateMany\",\"deleteMany\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "axYgCAQAAEQAIC4AAEAAMC8AAAkAEDAAAEAAMDECAAAAAUIBAEIAIUMBAEIAIUQIAEMAIQEAAAABACAKAwAARgAgLgAARQAwLwAAAwAQMAAARQAwMQIAQQAhMgEAQgAhMwEAQgAhNAIAQQAhNQIAQQAhNgIAQQAhAQMAAGUAIAoDAABGACAuAABFADAvAAADABAwAABFADAxAgAAAAEyAQBCACEzAQBCACE0AgBBACE1AgBBACE2AgBBACEDAAAAAwAgAQAABAAwAgAABQAgAQAAAAMAIAEAAAABACAIBAAARAAgLgAAQAAwLwAACQAQMAAAQAAwMQIAQQAhQgEAQgAhQwEAQgAhRAgAQwAhAQQAAGQAIAMAAAAJACABAAAKADACAAABACADAAAACQAgAQAACgAwAgAAAQAgAwAAAAkAIAEAAAoAMAIAAAEAIAUEAABjACAxAgAAAAFCAQAAAAFDAQAAAAFECAAAAAEBCwAADgAgBDECAAAAAUIBAAAAAUMBAAAAAUQIAAAAAQELAAAQADABCwAAEAAwBQQAAFYAIDECAE0AIUIBAEwAIUMBAEwAIUQIAFUAIQIAAAABACALAAATACAEMQIATQAhQgEATAAhQwEATAAhRAgAVQAhAgAAAAkAIAsAABUAIAIAAAAJACALAAAVACADAAAAAQAgEgAADgAgEwAAEwAgAQAAAAEAIAEAAAAJACAFBQAAUAAgGAAAUQAgGQAAVAAgGgAAUwAgGwAAUgAgBy4AAD0AMC8AABwAEDAAAD0AMDECADYAIUIBADcAIUMBADcAIUQIAD4AIQMAAAAJACABAAAbADAXAAAcACADAAAACQAgAQAACgAwAgAAAQAgAQAAAAUAIAEAAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACAHAwAATwAgMQIAAAABMgEAAAABMwEAAAABNAIAAAABNQIAAAABNgIAAAABAQsAACQAIAYxAgAAAAEyAQAAAAEzAQAAAAE0AgAAAAE1AgAAAAE2AgAAAAEBCwAAJgAwAQsAACYAMAcDAABOACAxAgBNACEyAQBMACEzAQBMACE0AgBNACE1AgBNACE2AgBNACECAAAABQAgCwAAKQAgBjECAE0AITIBAEwAITMBAEwAITQCAE0AITUCAE0AITYCAE0AIQIAAAADACALAAArACACAAAAAwAgCwAAKwAgAwAAAAUAIBIAACQAIBMAACkAIAEAAAAFACABAAAAAwAgBQUAAEcAIBgAAEgAIBkAAEsAIBoAAEoAIBsAAEkAIAkuAAA1ADAvAAAyABAwAAA1ADAxAgA2ACEyAQA3ACEzAQA3ACE0AgA2ACE1AgA2ACE2AgA2ACEDAAAAAwAgAQAAMQAwFwAAMgAgAwAAAAMAIAEAAAQAMAIAAAUAIAkuAAA1ADAvAAAyABAwAAA1ADAxAgA2ACEyAQA3ACEzAQA3ACE0AgA2ACE1AgA2ACE2AgA2ACENBQAAOQAgGAAAPAAgGQAAOQAgGgAAOQAgGwAAOQAgNwIAAAABOAIAAAAEOQIAAAAEOgIAAAABOwIAAAABPAIAAAABPQIAAAABQQIAOwAhDgUAADkAIBoAADoAIBsAADoAIDcBAAAAATgBAAAABDkBAAAABDoBAAAAATsBAAAAATwBAAAAAT0BAAAAAT4BAAAAAT8BAAAAAUABAAAAAUEBADgAIQ4FAAA5ACAaAAA6ACAbAAA6ACA3AQAAAAE4AQAAAAQ5AQAAAAQ6AQAAAAE7AQAAAAE8AQAAAAE9AQAAAAE-AQAAAAE_AQAAAAFAAQAAAAFBAQA4ACEINwIAAAABOAIAAAAEOQIAAAAEOgIAAAABOwIAAAABPAIAAAABPQIAAAABQQIAOQAhCzcBAAAAATgBAAAABDkBAAAABDoBAAAAATsBAAAAATwBAAAAAT0BAAAAAT4BAAAAAT8BAAAAAUABAAAAAUEBADoAIQ0FAAA5ACAYAAA8ACAZAAA5ACAaAAA5ACAbAAA5ACA3AgAAAAE4AgAAAAQ5AgAAAAQ6AgAAAAE7AgAAAAE8AgAAAAE9AgAAAAFBAgA7ACEINwgAAAABOAgAAAAEOQgAAAAEOggAAAABOwgAAAABPAgAAAABPQgAAAABQQgAPAAhBy4AAD0AMC8AABwAEDAAAD0AMDECADYAIUIBADcAIUMBADcAIUQIAD4AIQ0FAAA5ACAYAAA8ACAZAAA8ACAaAAA8ACAbAAA8ACA3CAAAAAE4CAAAAAQ5CAAAAAQ6CAAAAAE7CAAAAAE8CAAAAAE9CAAAAAFBCAA_ACENBQAAOQAgGAAAPAAgGQAAPAAgGgAAPAAgGwAAPAAgNwgAAAABOAgAAAAEOQgAAAAEOggAAAABOwgAAAABPAgAAAABPQgAAAABQQgAPwAhCAQAAEQAIC4AAEAAMC8AAAkAEDAAAEAAMDECAEEAIUIBAEIAIUMBAEIAIUQIAEMAIQg3AgAAAAE4AgAAAAQ5AgAAAAQ6AgAAAAE7AgAAAAE8AgAAAAE9AgAAAAFBAgA5ACELNwEAAAABOAEAAAAEOQEAAAAEOgEAAAABOwEAAAABPAEAAAABPQEAAAABPgEAAAABPwEAAAABQAEAAAABQQEAOgAhCDcIAAAAATgIAAAABDkIAAAABDoIAAAAATsIAAAAATwIAAAAAT0IAAAAAUEIADwAIQNFAAADACBGAAADACBHAAADACAKAwAARgAgLgAARQAwLwAAAwAQMAAARQAwMQIAQQAhMgEAQgAhMwEAQgAhNAIAQQAhNQIAQQAhNgIAQQAhCgQAAEQAIC4AAEAAMC8AAAkAEDAAAEAAMDECAEEAIUIBAEIAIUMBAEIAIUQIAEMAIUgAAAkAIEkAAAkAIAAAAAAAAU0BAAAAAQVNAgAAAAFTAgAAAAFUAgAAAAFVAgAAAAFWAgAAAAEFEgAAZwAgEwAAagAgSgAAaAAgSwAAaQAgUAAAAQAgAxIAAGcAIEoAAGgAIFAAAAEAIAAAAAAABU0IAAAAAVMIAAAAAVQIAAAAAVUIAAAAAVYIAAAAAQsSAABXADATAABcADBKAABYADBLAABZADBMAABaACBNAABbADBOAABbADBPAABbADBQAABbADBRAABdADBSAABeADAFMQIAAAABMgEAAAABMwEAAAABNAIAAAABNQIAAAABAgAAAAUAIBIAAGIAIAMAAAAFACASAABiACATAABhACABCwAAZgAwCgMAAEYAIC4AAEUAMC8AAAMAEDAAAEUAMDECAAAAATIBAEIAITMBAEIAITQCAEEAITUCAEEAITYCAEEAIQIAAAAFACALAABhACACAAAAXwAgCwAAYAAgCS4AAF4AMC8AAF8AEDAAAF4AMDECAEEAITIBAEIAITMBAEIAITQCAEEAITUCAEEAITYCAEEAIQkuAABeADAvAABfABAwAABeADAxAgBBACEyAQBCACEzAQBCACE0AgBBACE1AgBBACE2AgBBACEFMQIATQAhMgEATAAhMwEATAAhNAIATQAhNQIATQAhBTECAE0AITIBAEwAITMBAEwAITQCAE0AITUCAE0AIQUxAgAAAAEyAQAAAAEzAQAAAAE0AgAAAAE1AgAAAAEEEgAAVwAwSgAAWAAwTAAAWgAgUAAAWwAwAAEEAABkACAFMQIAAAABMgEAAAABMwEAAAABNAIAAAABNQIAAAABBDECAAAAAUIBAAAAAUMBAAAAAUQIAAAAAQIAAAABACASAABnACADAAAACQAgEgAAZwAgEwAAawAgBgAAAAkAIAsAAGsAIDECAE0AIUIBAEwAIUMBAEwAIUQIAFUAIQQxAgBNACFCAQBMACFDAQBMACFECABVACECBAYCBQADAQMAAQEEBwAAAAAFBQAIGAAJGQAKGgALGwAMAAAAAAAFBQAIGAAJGQAKGgALGwAMAQMAAQEDAAEFBQARGAASGQATGgAUGwAVAAAAAAAFBQARGAASGQATGgAUGwAVBgIBBwgBCAsBCQwBCg0BDA8BDREEDhIFDxQBEBYEERcGFBgBFRkBFhoEHB0HHR4NHh8CHyACICECISICIiMCIyUCJCcEJSgOJioCJywEKC0PKS4CKi8CKzAELDMQLTQW"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.js"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.js");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map