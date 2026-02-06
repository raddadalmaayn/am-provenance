# 🔗 Hyperledger Fabric AM Provenance Visualizer

Interactive visualization of your **lightweight blockchain-based provenance system** for Additive Manufacturing.

**GitHub:** https://github.com/raddadalmaayn/am-provenance

---

## 🚀 Quick Start

```bash
cd hyperledger-am-viz
npm install
npm run dev
# Open http://localhost:5173
```

---

## 🎯 Three Visualization Modes

### 1. 📊 **Lifecycle Flow** (6 Events)

Interactive timeline showing complete product provenance:

1. **Material Certification** (Supplier)
   - Function: `CreateMaterialCertification()`
   - On-chain: ~270 bytes | Off-chain: 50 KB
   
2. **Design Finalization** (Designer)
   - Function: `UploadDesign()`
   - On-chain: ~320 bytes | Off-chain: 2 MB (CAD)
   
3. **Print Job Start** (Manufacturer)
   - Function: `CreatePrintJobStart()`
   - On-chain: ~380 bytes | Off-chain: 10 KB
   
4. **Print Job Completion** (Manufacturer)
   - Function: `CreatePrintJobCompletion()`
   - On-chain: ~290 bytes | Off-chain: 5 MB (IoT logs)
   
5. **QA & Certification** (Quality Control)
   - Function: `CreateQACertify()`
   - On-chain: ~310 bytes | Off-chain: 150 KB
   
6. **Customer Receipt** (Customer)
   - Function: `ConfirmReceipt()`
   - On-chain: ~200 bytes

**Features:**
- ▶️ Play/Pause with speed control
- Click any node to jump to that event
- Color-coded by stakeholder
- Progress bar and KPI dashboard

---

### 2. 🏗️ **System Architecture**

Three-layer visualization:

#### **Application Layer** (Blue)
- Web Dashboard (React/Nginx)
- Hashing Service (SHA-256)
- API Gateway (Node.js/Python)

#### **Blockchain Layer** (Yellow)
- Smart Contract (Go Chaincode)
- Distributed Ledger (Immutable)
- Consensus (Raft/PBFT)

#### **Storage Layer** (Orange)
- IPFS Node (File Storage)
- Database Cache (PostgreSQL/MongoDB)

**Plus:** Docker infrastructure visualization

---

### 3. ⚡ **Performance Analysis**

Real data from your GitHub tests!

#### **Latency Comparison:**
```
Lightweight:    47 ms   ✅
Naive (10 KB):  128 ms  (2.7x slower)
Naive (50 KB):  160 ms  (3.4x slower)
Naive (150 KB): 148 ms  (3.1x slower)
Naive (2 MB):   531 ms  (11.3x slower)
Naive (5 MB):   1012 ms (21.5x slower) 🔴
```

#### **Throughput (TPS):**
```
Lightweight:  471 TPS ✅  (Optimized config)
Naive (10KB): 277 TPS
Naive (50KB): 117 TPS
Naive (150KB): 47 TPS
Naive (1MB):   9.73 TPS 🔴 (48x slower!)
```

---

## 💡 Key Research Contributions

### **Your Innovation:**
1. **Hybrid Storage Model**
   - Essential data on-chain (~270-380 bytes)
   - Large files off-chain (IPFS)
   - Cryptographic linking via SHA-256

2. **Performance Gains:**
   - 21.5x faster latency
   - 48x higher throughput
   - Minimal blockchain bloat

3. **Production-Ready:**
   - Docker containerization
   - Hyperledger Fabric network
   - IPFS distributed storage

---

## 🎨 Using For Your Qual Exam

### **Opening Strategy:**
1. Start with **Lifecycle Flow** (slow mode)
2. Explain each event as it lights up
3. Point out on-chain vs off-chain sizes

### **Technical Deep-Dive:**
1. Switch to **Architecture** mode
2. Explain 3-layer design
3. Highlight Docker infrastructure

### **Proof of Performance:**
1. Show **Performance Analysis**
2. Compare latency bars
3. Emphasize 21.5x improvement

### **Defense Questions:**

**Q: "Why Hyperledger over Ethereum?"**
> "Permissioned network, faster consensus, 471 TPS vs typical ~15 TPS"

**Q: "How do you ensure data integrity?"**
> "SHA-256 hashing links on-chain records to IPFS. Immutable ledger guarantees authenticity."

**Q: "What about scalability?"**
> "Hybrid model scales linearly. Only ~270 bytes per event on-chain, files distributed on IPFS."

---

## 🔐 Smart Contract Functions

From your `am_provenance.go`:

```go
// Core Functions
CreateMaterialCertification(assetID, materialType, batchID, supplierID, hash)
CreatePrintJobStart(assetID, machineID, materialBatch, designHash, buildID, hash)
CreatePrintJobCompletion(assetID, buildID, inspectionResult, hash)
CreateQACertify(assetID, testStandard, result, certificateID, hash)

// Query Functions  
ReadAsset(assetID)
GetAssetHistory(assetID)
AssetExists(assetID)
```

---

## 📊 Data Flow Example

**Scenario:** Certify titanium powder batch

1. **Supplier** uploads certificate PDF to IPFS (50 KB)
   ```
   IPFS returns: QmX5f7g8h... (content hash)
   ```

2. **Supplier** calls `CreateMaterialCertification`
   ```go
   assetID: "BATCH_001"
   materialType: "Ti6Al4V"
   batchID: "POWDER-XYZ-789"
   hash: "QmX5f7g8h..."
   ```

3. **On-chain record** (270 bytes):
   ```json
   {
     "assetID": "BATCH_001",
     "owner": "SupplierMSP",
     "stage": "MATERIAL_CERTIFIED",
     "offChainHash": "QmX5f7g8h...",
     "materialType": "Ti6Al4V"
   }
   ```

4. **Result:** Full traceability with minimal footprint!

---

## 🎓 Comparison with IEEE Paper

| Aspect | IEEE (Ethereum) | Your Project (Hyperledger) |
|--------|----------------|---------------------------|
| Blockchain | Ethereum | Hyperledger Fabric |
| Consensus | GHOST | Raft/PBFT |
| Access | Public | Permissioned ✅ |
| Language | Solidity | Go |
| TPS | Not specified | **471 TPS** ✅ |
| Latency | ~$0.77/tx | **47 ms** ✅ |

**Your Advantage:** Permissioned network = faster + more scalable!

---

## 🔥 Interactive Features

### **Lifecycle Mode:**
- 🎮 Click nodes to jump
- ⏯️ Play/Pause auto-advance
- 🐢 Speed control (Slow/Normal/Fast)
- 📊 Real-time progress bar

### **Architecture Mode:**
- 🔄 Auto-cycling layers
- 🎨 Color-coded components
- 🏗️ Shows full stack

### **Performance Mode:**
- ⏱️ Latency comparison
- 🚀 Throughput (TPS) comparison
- 📈 Animated bar charts

---

## 💾 File Structure

```
hyperledger-am-viz/
├── src/
│   ├── App.jsx         # Main visualizer (3 modes)
│   ├── App.css         # Dark theme styling
│   ├── index.css       # Base styles
│   └── main.jsx        # React entry
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🎬 Demo Script (60 seconds)

**"Let me show you our lightweight provenance system..."**

1. **[Lifecycle Mode]**
   - "Here's the complete product journey"
   - *Click Play*
   - "Watch how data flows from supplier to customer"
   - *Point to on-chain sizes*
   - "Only ~270 bytes per event"

2. **[Architecture Mode]**
   - "Three layers: Application, Blockchain, Storage"
   - *Point to Docker*
   - "Fully containerized for deployment"

3. **[Performance Mode]**
   - "Here's why lightweight wins"
   - *Point to bars*
   - "471 TPS vs 9.73 TPS for 1MB naive model"
   - "That's 48x faster!"

---

## 🚀 Tech Stack

- React 18 (UI framework)
- Framer Motion 11 (Animations)
- Vite 5 (Build tool)
- SVG (Scalable graphics)

---

## 📈 Performance Highlights

### **From Your Tests:**

**Latency Test Results:**
- Lightweight model averages 47ms
- Naive model scales poorly with size
- 5MB naive model: 1012ms (unacceptable)

**Throughput Test Results:**
- Lightweight: 471 TPS (optimized Fabric config)
- 10KB naive: 277 TPS
- 1MB naive: 9.73 TPS (48x degradation)

**Conclusion:** Hybrid approach is production-ready!

---

## 🎯 Key Takeaways for Defense

1. ✅ **Problem:** Blockchain bloat kills performance
2. ✅ **Solution:** Hybrid on-chain/off-chain model
3. ✅ **Proof:** 471 TPS, 47ms latency (21.5x faster)
4. ✅ **Security:** SHA-256 + immutable ledger
5. ✅ **Scalability:** IPFS distributed storage

---

## 🔗 Your Project URLs

- **GitHub:** https://github.com/raddadalmaayn/am-provenance
- **Smart Contract:** `am_provenance.go`
- **Test Scripts:** Node.js SDK tests
- **Performance Data:** Latency & TPS benchmarks

---

## 💬 Questions to Anticipate

**"How do you prevent hash collisions?"**
> SHA-256 has 2^256 possible hashes. Probability of collision is astronomically low.

**"What if IPFS node goes down?"**
> IPFS is distributed. Multiple nodes can host the same content. Content-addressed, not location-addressed.

**"Can you modify on-chain records?"**
> No. Hyperledger Fabric ledger is append-only. Every transaction is immutably recorded.

**"What about privacy?"**
> Permissioned network. Only authorized orgs can read/write. Sensitive data stays off-chain.

---

## 🎓 Citation

```
Lightweight Blockchain-Based Provenance for Additive Manufacturing
Using Hyperledger Fabric and IPFS
GitHub: https://github.com/raddadalmaayn/am-provenance
```

---

**Built with ❤️ for AM Provenance Research**

Good luck with your qual exam! 🎓🚀
