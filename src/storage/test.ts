import { GetBucketCorsCommand } from "@aws-sdk/client-s3";
import { s3Client } from "../config/bucket.config.js";

import {PutUrl} from "../storage/upload.bucket.js";
const Url=async()=>{return PutUrl("text/plain","test.txt",1000,"test-key");};
console.log("Generated URL:", await Url());