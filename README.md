# Ethereum RPC Practice
Blockchain Lab #2 - Kookmin University

## 프로젝트 설명
JSON-RPC와 ethers.js 두 가지 방식으로 이더리움 최신 블록 번호와 트랜잭션 수를 조회합니다.

## 설치 방법
```bash
cd json-rpc && npm install
cd ../ethers && npm install
```

## .env 설정
루트 폴더에 .env 파일 생성 후 아래 내용 입력:
```
INFURA_API_KEY=여기에_API_키_입력
```

## 실행 방법
JSON-RPC 방식:
```bash
cd json-rpc && node index.js
```
ethers.js 방식:
```bash
cd ethers && node index.js
```
