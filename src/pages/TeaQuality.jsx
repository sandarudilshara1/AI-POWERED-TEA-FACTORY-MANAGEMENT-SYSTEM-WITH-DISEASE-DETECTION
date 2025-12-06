import React, { useState } from 'react';
import { Coffee, DollarSign, Award, TrendingUp, Leaf, CheckCircle2, XCircle } from 'lucide-react';

const TeaQuality = () => {
  const [formData, setFormData] = useState({
    teaFlavor: '',
    particleSize: '',
    moistureContent: '',
    colorValue: '',
    aromaPower: '',
    tasteStrength: '',
    solubility: '',
    caffeineContent: '',
    powderFineness: '',
    batchWeight: ''
  });

  const [results, setResults] = useState(null);

  const teaFlavors = [
    { 
      value: 'black_tea', 
      label: 'Black Tea Powder',
      basePrice: 25500,
      standards: {
        particleSize: [80, 100], // mesh
        moisture: [2, 4], // %
        color: [70, 90], // L* value
        aroma: [7, 10], // score
        taste: [7, 10], // score
        solubility: [95, 100], // %
        caffeine: [2.5, 4.5], // %
        fineness: [90, 100] // %
      }
    },
    { 
      value: 'green_tea', 
      label: 'Green Tea Powder',
      basePrice: 36000,
      standards: {
        particleSize: [100, 120],
        moisture: [2, 3.5],
        color: [45, 65],
        aroma: [8, 10],
        taste: [7, 10],
        solubility: [97, 100],
        caffeine: [2.0, 3.5],
        fineness: [95, 100]
      }
    },
    { 
      value: 'oolong_tea', 
      label: 'Oolong Tea Powder',
      basePrice: 42000,
      standards: {
        particleSize: [85, 110],
        moisture: [2, 4],
        color: [55, 75],
        aroma: [7, 10],
        taste: [7, 10],
        solubility: [94, 99],
        caffeine: [2.5, 4.0],
        fineness: [92, 100]
      }
    },
    { 
      value: 'white_tea', 
      label: 'White Tea Powder',
      basePrice: 54000,
      standards: {
        particleSize: [90, 115],
        moisture: [2, 3],
        color: [80, 95],
        aroma: [8, 10],
        taste: [8, 10],
        solubility: [96, 100],
        caffeine: [1.5, 3.0],
        fineness: [94, 100]
      }
    },
    { 
      value: 'matcha', 
      label: 'Matcha Powder',
      basePrice: 105000,
      standards: {
        particleSize: [200, 300],
        moisture: [2, 3],
        color: [35, 50],
        aroma: [9, 10],
        taste: [8, 10],
        solubility: [98, 100],
        caffeine: [2.8, 3.5],
        fineness: [98, 100]
      }
    },
    { 
      value: 'chai_spice', 
      label: 'Chai Spice Tea Powder',
      basePrice: 28500,
      standards: {
        particleSize: [70, 95],
        moisture: [3, 5],
        color: [60, 80],
        aroma: [8, 10],
        taste: [7, 10],
        solubility: [92, 98],
        caffeine: [2.0, 3.5],
        fineness: [88, 98]
      }
    },
    { 
      value: 'earl_grey', 
      label: 'Earl Grey Tea Powder',
      basePrice: 33000,
      standards: {
        particleSize: [85, 105],
        moisture: [2, 4],
        color: [65, 85],
        aroma: [8, 10],
        taste: [7, 10],
        solubility: [95, 99],
        caffeine: [2.5, 4.0],
        fineness: [92, 100]
      }
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateQualityAndPrice = () => {
    const flavor = teaFlavors.find(t => t.value === formData.teaFlavor);
    if (!flavor) return;

    const standards = flavor.standards;
    let qualityScore = 0;
    let maxScore = 0;
    const parameterResults = [];

    // Check each parameter
    const parameters = [
      { name: 'Particle Size', value: parseFloat(formData.particleSize), range: standards.particleSize, unit: 'mesh', weight: 12 },
      { name: 'Moisture Content', value: parseFloat(formData.moistureContent), range: standards.moisture, unit: '%', weight: 15 },
      { name: 'Color Value', value: parseFloat(formData.colorValue), range: standards.color, unit: 'L*', weight: 10 },
      { name: 'Aroma Power', value: parseFloat(formData.aromaPower), range: standards.aroma, unit: '/10', weight: 15 },
      { name: 'Taste Strength', value: parseFloat(formData.tasteStrength), range: standards.taste, unit: '/10', weight: 15 },
      { name: 'Solubility', value: parseFloat(formData.solubility), range: standards.solubility, unit: '%', weight: 13 },
      { name: 'Caffeine Content', value: parseFloat(formData.caffeineContent), range: standards.caffeine, unit: '%', weight: 10 },
      { name: 'Powder Fineness', value: parseFloat(formData.powderFineness), range: standards.fineness, unit: '%', weight: 10 }
    ];

    parameters.forEach(param => {
      maxScore += param.weight;
      const isInRange = param.value >= param.range[0] && param.value <= param.range[1];
      
      if (isInRange) {
        qualityScore += param.weight;
        parameterResults.push({
          name: param.name,
          value: param.value,
          unit: param.unit,
          range: param.range,
          status: 'pass',
          score: param.weight
        });
      } else {
        // Partial score for near-miss
        const deviation = Math.min(
          Math.abs(param.value - param.range[0]),
          Math.abs(param.value - param.range[1])
        );
        const rangeSize = param.range[1] - param.range[0];
        const partialScore = Math.max(0, param.weight * (1 - (deviation / rangeSize)));
        
        qualityScore += partialScore;
        parameterResults.push({
          name: param.name,
          value: param.value,
          unit: param.unit,
          range: param.range,
          status: 'fail',
          score: partialScore
        });
      }
    });

    const qualityPercentage = (qualityScore / maxScore) * 100;

    // Determine grade and price multiplier
    let grade, gradeLabel, priceMultiplier, qualityStatus;
    
    if (qualityPercentage >= 95) {
      grade = 'A+';
      gradeLabel = 'Premium Grade';
      priceMultiplier = 1.35;
      qualityStatus = 'Exceptional Quality';
    } else if (qualityPercentage >= 90) {
      grade = 'A';
      gradeLabel = 'Superior Grade';
      priceMultiplier = 1.25;
      qualityStatus = 'Excellent Quality';
    } else if (qualityPercentage >= 85) {
      grade = 'A-';
      gradeLabel = 'High Grade';
      priceMultiplier = 1.15;
      qualityStatus = 'Very Good Quality';
    } else if (qualityPercentage >= 80) {
      grade = 'B+';
      gradeLabel = 'Good Grade';
      priceMultiplier = 1.05;
      qualityStatus = 'Good Quality';
    } else if (qualityPercentage >= 75) {
      grade = 'B';
      gradeLabel = 'Standard Grade';
      priceMultiplier = 1.0;
      qualityStatus = 'Standard Quality';
    } else if (qualityPercentage >= 70) {
      grade = 'B-';
      gradeLabel = 'Commercial Grade';
      priceMultiplier = 0.90;
      qualityStatus = 'Acceptable Quality';
    } else if (qualityPercentage >= 60) {
      grade = 'C';
      gradeLabel = 'Low Grade';
      priceMultiplier = 0.75;
      qualityStatus = 'Below Standard';
    } else {
      grade = 'D';
      gradeLabel = 'Reject Grade';
      priceMultiplier = 0.50;
      qualityStatus = 'Poor Quality - Not Recommended';
    }

    // Calculate pricing
    const batchWeight = parseFloat(formData.batchWeight) || 0;
    const basePrice = flavor.basePrice;
    const adjustedPricePerKg = basePrice * priceMultiplier;
    const totalBatchValue = adjustedPricePerKg * batchWeight;
    
    // Market comparison
    const marketAvgPrice = basePrice;
    const priceDifference = adjustedPricePerKg - marketAvgPrice;
    const pricePercentDiff = ((priceDifference / marketAvgPrice) * 100).toFixed(1);

    setResults({
      flavorName: flavor.label,
      qualityScore: qualityPercentage,
      grade,
      gradeLabel,
      qualityStatus,
      priceMultiplier,
      basePrice,
      adjustedPricePerKg,
      totalBatchValue,
      batchWeight,
      marketAvgPrice,
      priceDifference,
      pricePercentDiff,
      parameterResults
    });
  };

  const clearForm = () => {
    setFormData({
      teaFlavor: '',
      particleSize: '',
      moistureContent: '',
      colorValue: '',
      aromaPower: '',
      tasteStrength: '',
      solubility: '',
      caffeineContent: '',
      powderFineness: '',
      batchWeight: ''
    });
    setResults(null);
  };

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'from-green-500 to-emerald-600';
    if (grade.startsWith('B')) return 'from-blue-500 to-indigo-600';
    if (grade === 'C') return 'from-yellow-500 to-orange-500';
    return 'from-gray-500 to-gray-600';
  };

  const getStatusIcon = (status) => {
    return status === 'pass' 
      ? <CheckCircle2 className="w-5 h-5 text-green-500" />
      : <XCircle className="w-5 h-5 text-orange-500" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-lg">
                <Coffee className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Tea Flavor Quality & Price Calculator</h1>
                <p className="text-gray-600 mt-1">Comprehensive quality assessment and price evaluation for tea powder</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Assessment Date</p>
              <p className="text-lg font-semibold text-gray-700">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-green-200">
              <Leaf className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-800">Quality Parameters Input</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tea Flavor Type *
                </label>
                <select
                  name="teaFlavor"
                  value={formData.teaFlavor}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                >
                  <option value="">Select Tea Flavor</option>
                  {teaFlavors.map(flavor => (
                    <option key={flavor.value} value={flavor.value}>
                      {flavor.label} - Base: Rs {flavor.basePrice.toLocaleString()}/kg
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Particle Size (mesh) *
                  </label>
                  <input
                    type="number"
                    name="particleSize"
                    value={formData.particleSize}
                    onChange={handleInputChange}
                    placeholder="e.g., 100"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Moisture Content (%) *
                  </label>
                  <input
                    type="number"
                    name="moistureContent"
                    value={formData.moistureContent}
                    onChange={handleInputChange}
                    placeholder="e.g., 3.0"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Color Value (L*) *
                  </label>
                  <input
                    type="number"
                    name="colorValue"
                    value={formData.colorValue}
                    onChange={handleInputChange}
                    placeholder="e.g., 75"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Aroma Power (0-10) *
                  </label>
                  <input
                    type="number"
                    name="aromaPower"
                    value={formData.aromaPower}
                    onChange={handleInputChange}
                    placeholder="e.g., 8"
                    min="0"
                    max="10"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Taste Strength (0-10) *
                  </label>
                  <input
                    type="number"
                    name="tasteStrength"
                    value={formData.tasteStrength}
                    onChange={handleInputChange}
                    placeholder="e.g., 8"
                    min="0"
                    max="10"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Solubility (%) *
                  </label>
                  <input
                    type="number"
                    name="solubility"
                    value={formData.solubility}
                    onChange={handleInputChange}
                    placeholder="e.g., 97"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Caffeine Content (%) *
                  </label>
                  <input
                    type="number"
                    name="caffeineContent"
                    value={formData.caffeineContent}
                    onChange={handleInputChange}
                    placeholder="e.g., 3.2"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Powder Fineness (%) *
                  </label>
                  <input
                    type="number"
                    name="powderFineness"
                    value={formData.powderFineness}
                    onChange={handleInputChange}
                    placeholder="e.g., 95"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Batch Weight (kg) *
                </label>
                <input
                  type="number"
                  name="batchWeight"
                  value={formData.batchWeight}
                  onChange={handleInputChange}
                  placeholder="e.g., 100"
                  step="0.1"
                  className="w-full px-4 py-3 border-2 border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <p className="text-xs text-gray-600 mt-2">Enter total batch weight for price calculation</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={calculateQualityAndPrice}
                  disabled={!formData.teaFlavor || !formData.particleSize || !formData.batchWeight}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed"
                >
                  Calculate Quality & Price
                </button>
                <button
                  onClick={clearForm}
                  className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-green-200">
              <Award className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-800">Quality & Price Results</h2>
            </div>

            {!results ? (
              <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                <Coffee className="w-24 h-24 mb-4 opacity-30" />
                <p className="text-lg text-center">Enter tea powder parameters to calculate<br />quality grade and pricing</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Grade Card */}
                <div className={`bg-gradient-to-r ${getGradeColor(results.grade)} rounded-xl p-6 text-white shadow-lg`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm opacity-90">Tea Flavor</p>
                      <p className="text-2xl font-bold">{results.flavorName}</p>
                    </div>
                    <div className="bg-white bg-opacity-20 backdrop-blur-sm w-24 h-24 rounded-full flex items-center justify-center border-4 border-white">
                      <span className="text-4xl font-bold">{results.grade}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">{results.gradeLabel}</span>
                      <span className="text-2xl font-bold">{results.qualityScore.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-white bg-opacity-30 rounded-full h-3">
                      <div
                        className="bg-white h-3 rounded-full transition-all duration-500"
                        style={{ width: `${results.qualityScore}%` }}
                      ></div>
                    </div>
                    <p className="text-sm opacity-90 mt-3">{results.qualityStatus}</p>
                  </div>
                </div>

                {/* Price Information */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                  <div className="flex items-center gap-2 mb-4">
                    <DollarSign className="w-6 h-6 text-green-600" />
                    <h3 className="text-xl font-bold text-gray-800">Price Analysis</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <p className="text-xs text-gray-600 mb-1">Base Price</p>
                      <p className="text-2xl font-bold text-gray-800">Rs {results.basePrice.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">per kg</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <p className="text-xs text-gray-600 mb-1">Quality Adjusted</p>
                      <p className="text-2xl font-bold text-green-600">Rs {results.adjustedPricePerKg.toFixed(0).toLocaleString()}</p>
                      <p className="text-xs text-gray-500">per kg</p>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">Price Multiplier</span>
                      <span className="text-lg font-bold text-green-600">×{results.priceMultiplier.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700">vs Market Average</span>
                      <span className={`text-lg font-bold ${results.priceDifference >= 0 ? 'text-green-600' : 'text-orange-600'}`}>
                        {results.priceDifference >= 0 ? '+' : ''}{results.pricePercentDiff}%
                      </span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-5 rounded-lg text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm opacity-90">Total Batch Value</p>
                        <p className="text-xs opacity-75 mt-1">{results.batchWeight} kg batch</p>
                      </div>
                      <p className="text-3xl font-bold">Rs {results.totalBatchValue.toFixed(0).toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Parameter Details */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Parameter Assessment
                  </h3>
                  <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                    {results.parameterResults.map((param, index) => (
                      <div key={index} className="bg-gray-50 p-3 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(param.status)}
                            <span className="font-semibold text-gray-800 text-sm">{param.name}</span>
                          </div>
                          <span className={`font-bold ${param.status === 'pass' ? 'text-green-600' : 'text-orange-600'}`}>
                            {param.value}{param.unit}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">
                            Standard: {param.range[0]}-{param.range[1]}{param.unit}
                          </span>
                          <span className="text-gray-500">
                            Score: {param.score.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendation */}
                <div className={`p-4 rounded-lg border-l-4 ${
                  results.grade.startsWith('A') 
                    ? 'bg-green-50 border-green-500' 
                    : results.grade.startsWith('B')
                    ? 'bg-blue-50 border-blue-500'
                    : 'bg-yellow-50 border-yellow-500'
                }`}>
                  <h4 className="font-bold text-gray-800 mb-2">Market Recommendation</h4>
                  <p className="text-sm text-gray-700">
                    {results.grade.startsWith('A') 
                      ? 'Premium quality tea powder suitable for high-end retail markets and specialty tea brands. Excellent profit margins expected.'
                      : results.grade.startsWith('B')
                      ? 'Good quality tea powder suitable for commercial retail and food service applications. Standard market pricing recommended.'
                      : 'Lower grade powder suitable for industrial applications or bulk commercial use. Consider quality improvements for better pricing.'
                    }
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeaQuality;
