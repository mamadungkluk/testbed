// Model path utilities for 3D file management

export interface ModelInfo {
  id: string;
  name: string;
  method: 'photogrammetry' | 'manual-modeling' | 'scanner';
  technique: string;
  filePath: string;
  vertices: string;
  faces: string;
  fileSize: string;
  processingTime: string;
  quality: 'High' | 'Medium' | 'Low';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
}

// Base paths for different model categories
export const MODEL_PATHS = {
  photogrammetry: '/models/fotogrametri/',
  manualModeling: '/models/pemodelan-manual/',
  scanner: '/models/pemindaian3d/'
} as const;

// Model file naming convention helper
export const generateModelFileName = (
  objectName: string, 
  technique: string, 
  extension: string = 'x3d'
): string => {
  const cleanObjectName = objectName.toLowerCase().replace(/\s+/g, '_');
  const cleanTechnique = technique.toLowerCase().replace(/\s+/g, '_');
  return `${cleanObjectName}_${cleanTechnique}.${extension}`;
};

// Get full model path
export const getModelPath = (
  method: keyof typeof MODEL_PATHS,
  fileName: string
): string => {
  return `${MODEL_PATHS[method]}${fileName}`;
};

// Validate model file exists (for development)
export const validateModelPath = async (filePath: string): Promise<boolean> => {
  try {
    const response = await fetch(filePath, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
};

// Model metadata for the application
export const AVAILABLE_MODELS: ModelInfo[] = [
  // Fotogrametri
  {
    id: 'candi_agisoft_fotogrametri',
    name: 'Candi Agisoft',
    method: 'photogrammetry',
    technique: 'Agisoft',
    filePath: '/models/fotogrametri/candi_agisoft.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model candi hasil fotogrametri dengan Agisoft.'
  },
  {
    id: 'candi_kirin_fotogrametri',
    name: 'Candi Kirin',
    method: 'photogrammetry',
    technique: 'Kirin',
    filePath: '/models/fotogrametri/candi-kirin.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model candi hasil fotogrametri dengan Kirin.'
  },
  {
    id: 'jamgadang_agisoft_fotogrametri',
    name: 'Jam Gadang Agisoft',
    method: 'photogrammetry',
    technique: 'Agisoft',
    filePath: '/models/fotogrametri/jamgadang-agisoft.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model Jam Gadang hasil fotogrametri dengan Agisoft.'
  },
  {
    id: 'jamgadang_polycam_fotogrametri',
    name: 'Jam Gadang Polycam',
    method: 'photogrammetry',
    technique: 'Polycam',
    filePath: '/models/fotogrametri/jamgadang-polycam.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model Jam Gadang hasil fotogrametri dengan Polycam.'
  },
  {
    id: 'topeng_kirin_fotogrametri',
    name: 'Topeng Kirin',
    method: 'photogrammetry',
    technique: 'Kirin',
    filePath: '/models/fotogrametri/topeng-kirin.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model topeng hasil fotogrametri dengan Kirin.'
  },
  {
    id: 'topeng_polycam_fotogrametri',
    name: 'Topeng Polycam',
    method: 'photogrammetry',
    technique: 'Polycam',
    filePath: '/models/fotogrametri/topeng-polycam.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model topeng hasil fotogrametri dengan Polycam.'
  },

  // Pemindaian 3D
  {
    id: 'candi_mejaputar_scanner',
    name: 'Candi Mejaputar',
    method: 'scanner',
    technique: 'Meja Putar',
    filePath: '/models/pemindaian3d/candi-mejaputar.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model candi hasil pemindaian 3D dengan meja putar.'
  },
  {
    id: 'candi_scannerputar_scanner',
    name: 'Candi Scanner Putar',
    method: 'scanner',
    technique: 'Scanner Putar',
    filePath: '/models/pemindaian3d/candi-scannerputar.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model candi hasil pemindaian 3D dengan scanner putar.'
  },
  {
    id: 'jamgadang_meja_scanner',
    name: 'Jam Gadang Meja',
    method: 'scanner',
    technique: 'Meja',
    filePath: '/models/pemindaian3d/jamgadang-meja.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model Jam Gadang hasil pemindaian 3D di atas meja.'
  },
  {
    id: 'jamgadang_scannerputar_scanner',
    name: 'Jam Gadang Scanner Putar',
    method: 'scanner',
    technique: 'Scanner Putar',
    filePath: '/models/pemindaian3d/jamgadang-scannerputar.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model Jam Gadang hasil pemindaian 3D dengan scanner putar.'
  },
  {
    id: 'topeng_gantung_scanner',
    name: 'Topeng Gantung',
    method: 'scanner',
    technique: 'Gantung',
    filePath: '/models/pemindaian3d/topeng-gantung.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model topeng hasil pemindaian 3D dengan posisi gantung.'
  },
  {
    id: 'topeng_meja_scanner',
    name: 'Topeng Meja',
    method: 'scanner',
    technique: 'Meja',
    filePath: '/models/pemindaian3d/topeng-meja.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Intermediate',
    description: 'Model topeng hasil pemindaian 3D di atas meja.'
  },

  // Pemodelan Manual
  {
    id: 'candi_box_modeling_manual',
    name: 'Candi Box Modeling',
    method: 'manual-modeling',
    technique: 'Box Modeling',
    filePath: '/models/pemodelan-manual/candi-manual.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Advanced',
    description: 'Model candi hasil pemodelan manual dengan teknik box modeling.'
  },
  {
    id: 'jam_gadang_polygonal_manual',
    name: 'Jam Gadang Polygonal',
    method: 'manual-modeling',
    technique: 'Polygonal',
    filePath: '/models/pemodelan-manual/jamgadang-insert-extrude.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Advanced',
    description: 'Model Jam Gadang hasil pemodelan manual dengan teknik polygonal.'
  },
  {
    id: 'topeng_sculpting_manual',
    name: 'Topeng Sculpting',
    method: 'manual-modeling',
    technique: 'Sculpting',
    filePath: '/models/pemodelan-manual/topeng-manual-sculpting.x3d',
    vertices: '-', faces: '-', fileSize: '-', processingTime: '-', quality: 'High', difficulty: 'Advanced',
    description: 'Model topeng hasil pemodelan manual dengan teknik sculpting.'
  }
];

// Helper functions for filtering and searching
export const getModelsByMethod = (method: ModelInfo['method']): ModelInfo[] => {
  return AVAILABLE_MODELS.filter(model => model.method === method);
};

export const getModelsByTechnique = (technique: string): ModelInfo[] => {
  return AVAILABLE_MODELS.filter(model => model.technique === technique);
};

export const getModelById = (id: string): ModelInfo | undefined => {
  return AVAILABLE_MODELS.find(model => model.id === id);
};

export const searchModels = (query: string): ModelInfo[] => {
  const lowercaseQuery = query.toLowerCase();
  return AVAILABLE_MODELS.filter(model => 
    model.name.toLowerCase().includes(lowercaseQuery) ||
    model.technique.toLowerCase().includes(lowercaseQuery) ||
    model.description.toLowerCase().includes(lowercaseQuery)
  );
};
