import { v4 as uuidv4 } from 'uuid';

export interface EvidenceBundle {
  bundle_id: string;
  timestamp: number;
  detector_version: string;
  device_id: string;
  detection_type: 'trapped-human' | 'missing-livestock';
  confidence: number;
  coords: { lat: number; lng: number };
  modalities: {
    sound: { features: number[]; snippet_base64?: string };
    thermal: { thumbnail_base64?: string; stats: any };
    micro_movement: { accel_summary: any };
    weak_rf: { beacon_signatures: string[]; macs_hashed: boolean };
  };
  meta: { battery: number; mesh_peers: number };
  signature: string;
  public_key_id: string;
}

let keyPair: CryptoKeyPair | null = null;

export async function generateKeyPair() {
  if (keyPair) return keyPair;
  
  keyPair = await window.crypto.subtle.generateKey(
    {
      name: "ECDSA",
      namedCurve: "P-256",
    },
    true,
    ["sign", "verify"]
  );
  return keyPair;
}

export async function signData(data: any): Promise<string> {
  const keys = await generateKeyPair();
  const encoder = new TextEncoder();
  const encoded = encoder.encode(JSON.stringify(data));
  
  const signature = await window.crypto.subtle.sign(
    {
      name: "ECDSA",
      hash: { name: "SHA-256" },
    },
    keys.privateKey,
    encoded
  );

  return btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(signature))));
}

export async function createEvidenceBundle(
  type: 'trapped-human' | 'missing-livestock',
  coords: { lat: number; lng: number },
  confidence: number
): Promise<EvidenceBundle> {
  const bundle: Omit<EvidenceBundle, 'signature'> = {
    bundle_id: uuidv4(),
    timestamp: Date.now(),
    detector_version: "v1.0.0",
    device_id: "DEV-" + uuidv4().slice(0, 8).toUpperCase(),
    detection_type: type,
    confidence,
    coords,
    modalities: {
      sound: { features: [0.1, 0.4, 0.9], snippet_base64: "" },
      thermal: { stats: { max: 37.5, avg: 36.2 } },
      micro_movement: { accel_summary: { peak: 1.2 } },
      weak_rf: { beacon_signatures: ["SIG-A", "SIG-B"], macs_hashed: true }
    },
    meta: { battery: 84, mesh_peers: 3 },
    public_key_id: "PK-" + uuidv4().slice(0, 6)
  };

  const signature = await signData(bundle);
  
  return {
    ...bundle,
    signature
  };
}
