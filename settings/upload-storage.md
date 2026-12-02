# Upload storage

`/dashboard/settings/upload-storage`

Upload storage lets you offload user-uploaded files to one or more external servers. This reduces the load on your origin server, improves reliability, and makes it easier to scale traffic for uploaded assets.

::: tip Asset storage
Check the [Site storage](site-storage.md) documentation to control where website assets (backgrounds, avatars, etc.) are stored.
:::

## How it works

Upload storage works by routing file uploads to a configured external server. That server exposes the files over HTTP, so users and visitors can access uploaded images directly without hitting your origin.

## Storage URL

The storage server must provide a publicly accessible URL for reading files. Check your service provider's documentation for the correct URL format.

Chevereto uses the Storage URL as a base URL to map stored files to their public location.

**Amazon S3 with direct storage:**

| Property     | Value                                        |
| ------------ | -------------------------------------------- |
| Bucket       | my-bucket                                    |
| Storage URL  | https://s3.amazonaws.com/my-bucket/          |
| Stored image | my-bucket/image.jpg                          |
| Mapped URL   | https://s3.amazonaws.com/my-bucket/image.jpg |

::: warning Use a CNAME
It is recommended to use a URL that matches your own domain. Take advantage of a [CNAME record](https://en.wikipedia.org/wiki/CNAME_record) to avoid exposing your storage provider's domain directly.
:::

**Amazon S3 with folder-based storage and custom CNAME (`img.domain.com`):**

| Property     | Value                                                 |
| ------------ | ----------------------------------------------------- |
| Bucket       | my-bucket                                             |
| Storage URL  | https://img.domain.com/my-bucket/                     |
| Stored image | /my-bucket/2020/10/06/image.jpg                       |
| Mapped URL   | https://img.domain.com/my-bucket/2020/10/06/image.jpg |

## Storage URL with CDN

To use a CDN, create a pull zone at your CDN provider pointing to the origin Storage URL.

For Amazon S3, the origin URL looks like:

```text
https://s3.amazonaws.com/my-bucket/
```

Your CDN will provide a URL such as:

```text
https://pullzone-url.at.cdn-service.com/
```

Adding a CNAME record for the CDN URL lets you use a custom Storage URL like:

```text
https://s3-cdn.domain.com/
```

## Providers

Upload storage supports Alibaba Cloud OSS, Amazon S3, Backblaze B2, FTP, Google Cloud, Local, Microsoft Azure, OpenStack, S3 Compatible and SFTP. Check [Storage providers](../integrations/storage-providers.md) for setup instructions for each one.

## Adding storages

Click on "Add storage".

## Storage values (common)

### Name

The name for the storage.

| Type   | Accepted      |
| ------ | ------------- |
| String | max length 32 |

### Bucket

The bucket where the files will be stored.

| Type   | Description     |
| ------ | --------------- |
| String | The bucket name |

### Key

The API key to access storage.

| Type   | Description |
| ------ | ----------- |
| String | Public key  |

### Secret

The API secret to access storage.

| Type   | Description |
| ------ | ----------- |
| String | Secret key  |

### Storage capacity

The capacity allowed for the storage.

| Type   | Example |
| ------ | ------- |
| String | 20 GB   |

### URL

The URL that will be mapped to the storage.

| Type   | Example                                       |
| ------ | --------------------------------------------- |
| String | `https://storage1.demo.chevereto.com/bucket/` |

::: warning
For the example above, a file at `https://storage1.demo.chevereto.com/bucket/example.jpg` should be resolving.
:::

## Alibaba Cloud OSS

Storage type: `oss`

### Endpoint

Alibaba Cloud OSS requires to provide the endpoint.

| Type   | Description                |
| ------ | -------------------------- |
| String | Alibaba Cloud OSS endpoint |

## Amazon S3

Storage type: `s3`

Amazon S3 (AWS S3) requires to provide the region. If your S3 provider isn't AWS you have to use [S3 Compatible](#s3-compatible).

| Type   | Description      |
| ------ | ---------------- |
| String | Amazon S3 region |

## Backblaze B2 (legacy)

Storage type: `b2`

Uses common settings, but Backblaze B2 names key/secret in differently.

| Value  | Description            |
| ------ | ---------------------- |
| Key    | Account ID             |
| Secret | Master Application Key |

## FTP

Storage type: `ftp`

FTP requires other values.

| Value    | Description            | Example                         |
| -------- | ---------------------- | ------------------------------- |
| Server   | IP address or hostname | `127.0.0.1` `ftp.chevereto.com` |
| Path     | Server FTP path        | `/path/in/server/`              |
|          |
| User     | FTP user               | username                        |
| Password | FTP password           | password                        |

## Google Cloud

Storage type: `gcloud`

Google Cloud requires to provide the key in JSON format.

### Private key

| Type   | Description           |
| ------ | --------------------- |
| String | Google Cloud JSON key |

## Local

Storage type: `local`

Local requires to provide the local path.

| Type   | Description |
| ------ | ----------- |
| String | Local path  |

## Microsoft Azure

Storage type: `azure`

Microsoft Azure requires other values.

| Value    | Description                 |
| -------- | --------------------------- |
| Account  | Microsoft Azure AccountName |
| Key      | Microsoft Azure Accountkey  |
| Endpoint | Microsoft Azure endpoint    |

## OpenStack

Storage type: `openstack`

OpenStack requires other values.

| Value        | Description                |
| ------------ | -------------------------- |
| Service name | For example, `swift`       |
| Identity URL | Identity API endpoint      |
| Username     | The username               |
| Password     | The password               |
| Region       | Storage region             |
| Container    | Storage container          |
| Tenant id    | Tenant id (account id)     |
| Tenant name  | Tenant name (account name) |

## S3 compatible

Storage type: `s3compatible`

S3 compatible requires to provide the region and the endpoint.

| Value    | Description      |
| -------- | ---------------- |
| Region   | Storage region   |
| Endpoint | Storage endpoint |

## SFTP

Storage type: `sftp`

Same as [FTP](#ftp), but using the [SSH File Transfer Protocol](https://en.wikipedia.org/wiki/SSH_File_Transfer_Protocol) protocol.
