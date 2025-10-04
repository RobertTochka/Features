import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { MailService } from './mail.service'

@Module({
  imports: [
    // MailerModule.forRootAsync({
    //   useFactory: getMailerConfig,
    //   inject: [ConfigService]
    // })
    ConfigModule
  ],
  providers: [MailService]
})
export class MailModule {}
