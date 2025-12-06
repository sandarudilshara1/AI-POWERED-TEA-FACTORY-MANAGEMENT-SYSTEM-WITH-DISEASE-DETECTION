import React, { useState, useRef } from 'react';
import { Upload, Camera, X, AlertCircle, CheckCircle, Clock, ChevronDown, ArrowLeft, Download, Filter, Search, Calendar, Eye } from 'lucide-react';

const TeaDiseaseDetection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [currentView, setCurrentView] = useState('detection');
  const [selectedReport, setSelectedReport] = useState(null);
  const [filterDisease, setFilterDisease] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const diseaseInfo = {
    BB: {
      name: 'Brown Blight',
      fullName: 'Colletotrichum gloeosporioides',
      color: 'bg-red-500',
      severity: 'High',
      symptoms: ['Brown/black lesions on leaves', 'Stem cankers', 'Severe defoliation'],
      impact: '20-30% yield loss',
      treatment: {
        immediate: ['Apply copper-based fungicide', 'Remove infected leaves', 'Improve air circulation'],
        preventive: ['Regular pruning', 'Avoid overhead irrigation', 'Apply preventive fungicide spray']
      }
    },
    RR: {
      name: 'Red Rust',
      fullName: 'Cephaleuros parasiticus',
      color: 'bg-orange-500',
      severity: 'Medium',
      symptoms: ['Orange-red powdery spots', 'Reduced photosynthesis', 'Leaf discoloration'],
      impact: '10-15% quality degradation',
      treatment: {
        immediate: ['Apply copper oxychloride', 'Prune affected branches', 'Improve drainage'],
        preventive: ['Maintain proper spacing', 'Regular monitoring', 'Balanced fertilization']
      }
    },
    RSM: {
      name: 'Red Spider Mite',
      fullName: 'Oligonychus coffeae',
      color: 'bg-amber-600',
      severity: 'High',
      symptoms: ['Leaf bronzing', 'Webbing on undersides', 'Stunted growth', 'Premature leaf drop'],
      impact: '15-25% yield loss',
      treatment: {
        immediate: ['Apply acaricide spray', 'Increase humidity', 'Remove severely infested plants'],
        preventive: ['Regular water spraying', 'Introduce natural predators', 'Monitor during dry periods']
      }
    },
    GL: {
      name: 'Healthy Leaf',
      fullName: 'No disease detected',
      color: 'bg-green-500',
      severity: 'None',
      symptoms: ['Vibrant green color', 'No discoloration', 'No damage'],
      impact: 'Optimal quality',
      treatment: {
        immediate: ['Continue regular care', 'Monitor for changes'],
        preventive: ['Maintain current practices', 'Regular inspection', 'Proper nutrition']
      }
    }
  };

  const allDetections = [
    { id: 1, disease: 'BB', confidence: 94.2, date: '2025-11-23', time: '14:30', status: 'treated', analyzedBy: 'John Silva', image: '/assets/leaf.webp' },
    { id: 2, disease: 'GL', confidence: 98.7, date: '2025-11-23', time: '13:15', status: 'healthy', analyzedBy: 'Maria Perera', image: '/assets/leaf.webp' },
    { id: 3, disease: 'RR', confidence: 87.5, date: '2025-11-23', time: '11:45', status: 'pending', analyzedBy: 'Kumar Fernando', image: '/assets/leaf.webp' },
    { id: 4, disease: 'RSM', confidence: 91.3, date: '2025-11-23', time: '10:20', status: 'treated', analyzedBy: 'Saman Dias', image: '/assets/leaf.webp' },
    { id: 5, disease: 'BB', confidence: 89.8, date: '2025-11-22', time: '16:45', status: 'treated', analyzedBy: 'John Silva', image: '/assets/leaf.webp' },
    { id: 6, disease: 'GL', confidence: 96.2, date: '2025-11-22', time: '15:30', status: 'healthy', analyzedBy: 'Maria Perera', image: '/assets/leaf.webp' },
    { id: 7, disease: 'RR', confidence: 92.1, date: '2025-11-22', time: '14:20', status: 'pending', analyzedBy: 'Kumar Fernando', image: '/assets/leaf.webp' },
    { id: 8, disease: 'RSM', confidence: 88.5, date: '2025-11-22', time: '11:10', status: 'treated', analyzedBy: 'Saman Dias', image: '/assets/leaf.webp' },
    { id: 9, disease: 'BB', confidence: 93.7, date: '2025-11-21', time: '09:15', status: 'treated', analyzedBy: 'John Silva', image: '/assets/leaf.webp' },
    { id: 10, disease: 'GL', confidence: 97.4, date: '2025-11-21', time: '08:30', status: 'healthy', analyzedBy: 'Maria Perera', image: '/assets/leaf.webp' },
  ];

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const diseases = ['BB', 'RR', 'RSM', 'GL'];
      const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
      const confidence = 85 + Math.random() * 13;
      
      setAnalysisResult({
        disease: randomDisease,
        confidence: confidence.toFixed(1),
        timestamp: new Date().toISOString()
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setAnalysisResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const viewReportDetail = (detection) => {
    setSelectedReport(detection);
    setCurrentView('report-detail');
  };

  const downloadReport = (detection) => {
    const reportContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Tea Disease Detection Report #${detection.id}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; color: #333; }
        .header { text-align: center; border-bottom: 3px solid #22c55e; padding-bottom: 20px; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: bold; color: #22c55e; margin-bottom: 10px; }
        .report-title { font-size: 28px; font-weight: bold; margin-bottom: 5px; }
        .report-subtitle { color: #666; font-size: 16px; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 30px 0; }
        .info-card { background: #f8fafc; padding: 20px; border-radius: 8px; border-left: 4px solid #22c55e; }
        .info-label { font-weight: bold; color: #374151; margin-bottom: 5px; }
        .info-value { font-size: 18px; }
        .disease-section { background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 25px; border-radius: 12px; margin: 25px 0; }
        .disease-name { font-size: 24px; font-weight: bold; color: #1e40af; margin-bottom: 8px; }
        .confidence { font-size: 36px; font-weight: bold; color: #059669; }
        .symptoms { background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .treatment { background: #dcfce7; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .section-title { font-size: 18px; font-weight: bold; margin-bottom: 15px; color: #374151; }
        .symptom-list, .treatment-list { list-style: none; padding: 0; }
        .symptom-list li, .treatment-list li { margin: 8px 0; padding-left: 20px; position: relative; }
        .symptom-list li:before { content: "⚠️"; position: absolute; left: 0; }
        .treatment-list li:before { content: "✅"; position: absolute; left: 0; }
        .footer { margin-top: 40px; text-align: center; padding-top: 20px; border-top: 2px solid #e5e7eb; color: #6b7280; }
        .generated-date { margin-top: 10px; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">� Tea Disease Detection System</div>
        <div class="report-title">Detection Report #${detection.id}</div>
        <div class="report-subtitle">Comprehensive Analysis Report</div>
    </div>
    
    <div class="info-grid">
        <div class="info-card">
            <div class="info-label">Detection Date</div>
            <div class="info-value">${detection.date} at ${detection.time}</div>
        </div>
        <div class="info-card">
            <div class="info-label">Report Generated</div>
            <div class="info-value">${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</div>
        </div>
    </div>
    
    <div class="disease-section">
        <div class="disease-name">${diseaseInfo[detection.disease].name}</div>
        <div style="color: #6b7280; font-style: italic; margin-bottom: 15px;">${diseaseInfo[detection.disease].fullName}</div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
                <div style="color: #6b7280;">Confidence Level</div>
                <div class="confidence">${detection.confidence}%</div>
            </div>
            <div style="text-align: right;">
                <div style="color: #6b7280;">Severity Level</div>
                <div style="font-size: 20px; font-weight: bold; color: #dc2626;">${diseaseInfo[detection.disease].severity}</div>
            </div>
        </div>
        <div style="margin-top: 15px; color: #6b7280;">
            <strong>Expected Impact:</strong> ${diseaseInfo[detection.disease].impact}
        </div>
    </div>
    
    <div class="symptoms">
        <div class="section-title">🔍 Observed Symptoms</div>
        <ul class="symptom-list">
            ${diseaseInfo[detection.disease].symptoms.map(symptom => `<li>${symptom}</li>`).join('')}
        </ul>
    </div>
    
    <div class="treatment">
        <div class="section-title">💊 Immediate Treatment Recommendations</div>
        <ul class="treatment-list">
            ${diseaseInfo[detection.disease].treatment.immediate.map(action => `<li>${action}</li>`).join('')}
        </ul>
    </div>
    
    <div class="treatment">
        <div class="section-title">🛡️ Preventive Measures</div>
        <ul class="treatment-list">
            ${diseaseInfo[detection.disease].treatment.preventive.map(action => `<li>${action}</li>`).join('')}
        </ul>
    </div>
    
    <div class="footer">
        <div style="font-weight: bold;">Tea Disease Detection System</div>
        <div>Advanced AI-Powered Plant Disease Analysis</div>
        <div class="generated-date">Report generated on ${new Date().toLocaleString()}</div>
    </div>
</body>
</html>`;
    
    const blob = new Blob([reportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tea-disease-report-${detection.id}-${detection.date}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredDetections = allDetections.filter(detection => {
    const matchesFilter = filterDisease === 'all' || detection.disease === filterDisease;
    const matchesSearch = detection.id.toString().includes(searchTerm) || 
                         diseaseInfo[detection.disease].name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         detection.analyzedBy.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const currentDisease = analysisResult ? diseaseInfo[analysisResult.disease] : null;
  const selectedDiseaseInfo = selectedReport ? diseaseInfo[selectedReport.disease] : null;

  if (currentView === 'history') {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => setCurrentView('detection')}
              className="flex items-center gap-2 text-green-600 hover:text-green-700 mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Detection
            </button>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Detection History</h1>
            <p className="text-gray-600">View and manage all disease detection records</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by ID, disease, or analyzer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <div className="relative">
                <Filter className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <select
                  value={filterDisease}
                  onChange={(e) => setFilterDisease(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
                >
                  <option value="all">All Diseases</option>
                  <option value="BB">Brown Blight</option>
                  <option value="RR">Red Rust</option>
                  <option value="RSM">Red Spider Mite</option>
                  <option value="GL">Healthy Leaf</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600">Showing {filteredDetections.length} results</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Report ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Disease Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Confidence
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date & Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredDetections.map((detection) => (
                    <tr key={detection.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        #{detection.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`w-4 h-4 ${diseaseInfo[detection.disease].color} rounded-full mr-3`}></div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {diseaseInfo[detection.disease].name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {detection.disease}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="text-sm font-medium text-gray-900">
                            {detection.confidence}%
                          </div>
                          <div className={`ml-2 w-16 bg-gray-200 rounded-full h-2`}>
                            <div
                              className={`h-2 rounded-full ${
                                detection.confidence >= 90 ? 'bg-green-500' :
                                detection.confidence >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${detection.confidence}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                          <div>
                            <div>{detection.date}</div>
                            <div className="text-xs text-gray-500">{detection.time}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => viewReportDetail(detection)}
                            className="text-green-600 hover:text-green-900 p-1 hover:bg-green-50 rounded transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => downloadReport(detection)}
                            className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded transition-colors"
                            title="Download PDF"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {filteredDetections.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No detection records found</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentView === 'report-detail' && selectedReport) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => setCurrentView('history')}
              className="flex items-center gap-2 text-green-600 hover:text-green-700 mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to History
            </button>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Detection Report #{selectedReport.id}</h1>
                <p className="text-gray-600">{selectedReport.date} at {selectedReport.time}</p>
              </div>
              <button
                onClick={() => downloadReport(selectedReport)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Analyzed Image</h2>
                <img src={selectedReport.image} alt="Tea leaf" className="w-full h-96 object-cover rounded-lg" />
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Disease Information</h2>
                <div className={`${selectedDiseaseInfo.color} bg-opacity-10 border-2 ${selectedDiseaseInfo.color.replace('bg-', 'border-')} rounded-lg p-6 mb-6`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedDiseaseInfo.name}</h3>
                      <p className="text-gray-600 italic">{selectedDiseaseInfo.fullName}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">{selectedReport.confidence}%</div>
                      <p className="text-sm text-gray-600">Confidence</p>
                    </div>
                  </div>
                  <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${selectedDiseaseInfo.color} text-white`}>
                    Severity: {selectedDiseaseInfo.severity}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Symptoms</h3>
                  <ul className="space-y-2">
                    {selectedDiseaseInfo.symptoms.map((symptom, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Immediate Actions
                    </h3>
                    <ul className="space-y-1">
                      {selectedDiseaseInfo.treatment.immediate.map((action, index) => (
                        <li key={index} className="text-red-800 text-sm ml-7">• {action}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h3 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Preventive Measures
                    </h3>
                    <ul className="space-y-1">
                      {selectedDiseaseInfo.treatment.preventive.map((action, index) => (
                        <li key={index} className="text-green-800 text-sm ml-7">• {action}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    Save Report
                  </button>
                  <button className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Create Treatment Plan
                  </button>
                  <button 
                    onClick={clearImage}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    New Scan
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Detection Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Report ID</p>
                    <p className="font-semibold text-gray-900">#{selectedReport.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date & Time</p>
                    <p className="font-semibold text-gray-900">{selectedReport.date}</p>
                    <p className="font-semibold text-gray-900">{selectedReport.time}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Analyzed By</p>
                    <p className="font-semibold text-gray-900">{selectedReport.analyzedBy}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-1 ${
                      selectedReport.status === 'treated' ? 'bg-green-100 text-green-700' :
                      selectedReport.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {selectedReport.status}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Impact</p>
                    <p className="font-semibold text-gray-900">{selectedDiseaseInfo.impact}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Actions</h3>
                <div className="space-y-3">
                  <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Create Treatment Plan
                  </button>
                  <button className="w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
                    Share Report
                  </button>
                  <button className="w-full py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium">
                    Print Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tea Disease Detection</h1>
          <p className="text-gray-600">Upload leaf images or capture photos to detect common tea diseases using AI-powered analysis</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Image Upload</h2>
              
              {!imagePreview ? (
                <div className="space-y-4">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-green-500 cursor-pointer transition-colors"
                  >
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-500">PNG, JPG, JPEG up to 10MB</p>
                  </div>
                  
                  <div className="flex gap-4">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Upload className="w-5 h-5" />
                      Choose File
                    </button>
                    <button
                      onClick={() => cameraInputRef.current?.click()}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Camera className="w-5 h-5" />
                      Take Photo
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <img 
                      src={imagePreview} 
                      alt="Selected leaf" 
                      className="w-full h-96 object-cover rounded-lg"
                    />
                    <button
                      onClick={clearImage}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {!analysisResult && (
                    <button
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                      className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold"
                    >
                      {isAnalyzing ? (
                        <span className="flex items-center justify-center gap-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Analyzing...
                        </span>
                      ) : (
                        'Analyze Image'
                      )}
                    </button>
                  )}
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            {analysisResult && currentDisease && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Analysis Results</h2>
                
                <div className={`${currentDisease.color} bg-opacity-10 border-2 ${currentDisease.color.replace('bg-', 'border-')} rounded-lg p-6 mb-6`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{currentDisease.name}</h3>
                      <p className="text-gray-600 italic">{currentDisease.fullName}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">{analysisResult.confidence}%</div>
                      <p className="text-sm text-gray-600">Confidence</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-600">Detected</p>
                      <p className="font-semibold">{new Date(analysisResult.timestamp).toLocaleTimeString()}</p>
                    </div>
                  </div>
                  
                  <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${currentDisease.color} text-white`}>
                    Severity: {currentDisease.severity}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Symptoms</h3>
                  <ul className="space-y-2">
                    {currentDisease.symptoms.map((symptom, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Immediate Actions
                    </h3>
                    <ul className="space-y-1">
                      {currentDisease.treatment.immediate.map((action, index) => (
                        <li key={index} className="text-red-800 text-sm ml-7">• {action}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h3 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Preventive Measures
                    </h3>
                    <ul className="space-y-1">
                      {currentDisease.treatment.preventive.map((action, index) => (
                        <li key={index} className="text-green-800 text-sm ml-7">• {action}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    Save Report
                  </button>
                  <button className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Create Treatment Plan
                  </button>
                  <button 
                    onClick={clearImage}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    New Scan
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Detection Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Today's Scans</span>
                  <span className="font-bold text-gray-900">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Diseases Found</span>
                  <span className="font-bold text-red-600">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Healthy Leaves</span>
                  <span className="font-bold text-green-600">16</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Avg Confidence</span>
                  <span className="font-bold text-gray-900">92.4%</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Disease Reference</h3>
              <div className="space-y-3">
                {Object.entries(diseaseInfo).map(([code, disease]) => (
                  <div key={code} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-3 h-3 ${disease.color} rounded-full mt-1.5 flex-shrink-0`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm">{disease.name}</p>
                      <p className="text-xs text-gray-600 truncate">{disease.fullName}</p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{code}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Recent Detections</h3>
                <button 
                  onClick={() => setCurrentView('history')}
                  className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All
                  <ChevronDown className="w-4 h-4 -rotate-90" />
                </button>
              </div>
              <div className="space-y-3">
                {allDetections.slice(0, 4).map((detection) => (
                  <div 
                    key={detection.id} 
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => viewReportDetail(detection)}
                  >
                    <div className={`w-10 h-10 ${diseaseInfo[detection.disease].color} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                      {detection.disease}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm">{diseaseInfo[detection.disease].name}</p>
                      <p className="text-xs text-gray-600">Report #{detection.id}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold text-gray-900">{detection.confidence}%</p>
                      <p className="text-xs text-gray-500">{detection.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeaDiseaseDetection;