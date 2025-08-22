import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { ConflictException, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { v4 as generateUuid } from 'uuid';


@Injectable()
export class S3Service extends S3Client {
     private bucketName: string
     private s3Region: String
     constructor(private readonly configService: ConfigService) {
          super({
               region: process.env.AWS_REGION_NAME as string,
               credentials: {
                    accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
                    secretAccessKey: process.env.AWS_ACCESS_SECRET_KEY as string
               }
          })
          this.bucketName = this.configService.get<string>('AWS_BUCKET_NAME') as string
     }
     async uploadFile(file: Express.Multer.File, prefix: string) {
          const filename = `${prefix}/${generateUuid()}`
          const cmd = this.sendFileCommand(file, filename)
          const response = await this.send(cmd)
          const { $metadata: { httpStatusCode } } = response
          if (httpStatusCode == 200) {
               return filename
          }
          throw new ConflictException('S3 AWS ERROR')
     }

     async deleteFile(filename: string) {
          const command = {
               Bucket: this.bucketName,
               Key: filename,
          };
          const data = await this.send(new DeleteObjectCommand(command));
     }

     sendFileCommand(file: Express.Multer.File, filename: string) {
          const command = new PutObjectCommand({
               Bucket: this.bucketName,
               Key: filename,
               Body: file.buffer,
               ContentType: file.mimetype
          })
          return command
     }
}