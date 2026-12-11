CREATE TABLE `culto_configuracion` (
	`id` integer PRIMARY KEY NOT NULL,
	`meet_url` text DEFAULT '' NOT NULL,
	`whatsapp_numero` text DEFAULT '549381413013923' NOT NULL,
	`en_vivo_manual` integer DEFAULT false NOT NULL,
	`devocional_inicio` text DEFAULT '06:30' NOT NULL,
	`devocional_fin` text DEFAULT '07:00' NOT NULL,
	`culto_dominical` text DEFAULT '11:00' NOT NULL,
	`transmision_inicio` text DEFAULT '11:40' NOT NULL,
	`transmision_fin` text DEFAULT '12:30' NOT NULL
);
--> statement-breakpoint
INSERT INTO `culto_configuracion` (`id`) VALUES (1);
