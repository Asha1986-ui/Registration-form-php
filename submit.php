<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Application Details - Submitted Successfully</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        .submission-container {
            max-width: 900px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            backdrop-filter: blur(10px);
            animation: slideInUp 0.8s ease-out;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .success-header {
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
            color: white;
            text-align: center;
            padding: 40px 20px;
        }
        
        .success-header h1 {
            font-size: 2.5rem;
            font-weight: 600;
            margin: 0;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .success-icon {
            font-size: 4rem;
            margin-bottom: 20px;
            animation: bounce 1s ease-in-out;
        }
        
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
            }
            40% {
                transform: translateY(-20px);
            }
            60% {
                transform: translateY(-10px);
            }
        }
        
        .details-content {
            padding: 40px;
        }
        
        .details-section {
            margin-bottom: 30px;
            background: #f8f9fa;
            border-radius: 15px;
            padding: 25px;
            border-left: 5px solid #667eea;
        }
        
        .details-section h3 {
            color: #495057;
            font-size: 1.3rem;
            font-weight: 600;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
        }
        
        .details-section h3::before {
            content: '';
            width: 8px;
            height: 8px;
            background: #667eea;
            border-radius: 50%;
            margin-right: 10px;
        }
        
        .detail-row {
            display: flex;
            margin-bottom: 15px;
            padding: 10px 0;
            border-bottom: 1px solid #e9ecef;
        }
        
        .detail-row:last-child {
            border-bottom: none;
            margin-bottom: 0;
        }
        
        .detail-label {
            font-weight: 600;
            color: #495057;
            min-width: 150px;
            margin-right: 20px;
        }
        
        .detail-value {
            color: #6c757d;
            flex: 1;
            word-break: break-word;
        }
        
        .skills-list {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }
        
        .skill-tag {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 8px 15px;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 500;
        }
        
        .file-info {
            background: #e3f2fd;
            border: 2px dashed #2196f3;
            border-radius: 10px;
            padding: 15px;
            text-align: center;
            color: #1976d2;
            font-weight: 500;
        }
        
        .back-button {
            text-align: center;
            margin-top: 30px;
        }
        
        .btn-back {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 30px;
            border: none;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            font-family: 'Poppins', sans-serif;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }
        
        .btn-back:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
            text-decoration: none;
            color: white;
        }
        
        .timestamp {
            text-align: center;
            color: #6c757d;
            font-style: italic;
            margin-top: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        .no-data {
            color: #6c757d;
            font-style: italic;
        }
        
        @media (max-width: 768px) {
            .submission-container {
                margin: 10px;
                border-radius: 15px;
            }
            
            .success-header h1 {
                font-size: 2rem;
            }
            
            .details-content {
                padding: 20px;
            }
            
            .detail-row {
                flex-direction: column;
            }
            
            .detail-label {
                min-width: auto;
                margin-bottom: 5px;
                margin-right: 0;
            }
            
            .skills-list {
                justify-content: center;
            }
        }
    </style>
</head>
<body>
    <div class="submission-container">
        <div class="success-header">
            <div class="success-icon">✅</div>
            <h1>Application Details Submitted Successfully</h1>
        </div>
        
        <div class="details-content">
            <?php
            // Function to safely get POST data
            function getPostData($key, $default = 'N/A') {
                return isset($_POST[$key]) && !empty($_POST[$key]) ? htmlspecialchars($_POST[$key]) : $default;
            }
            
            // Function to format skills array
            function formatSkills($skills) {
                if (empty($skills)) {
                    return 'N/A';
                }
                return $skills;
            }
            
            // Function to format file info
            function formatFileInfo($file) {
                if (empty($file['name'])) {
                    return 'N/A';
                }
                return htmlspecialchars($file['name']) . ' (' . formatFileSize($file['size']) . ')';
            }
            
            // Function to format file size
            function formatFileSize($bytes) {
                if ($bytes >= 1048576) {
                    return round($bytes / 1048576, 2) . ' MB';
                } elseif ($bytes >= 1024) {
                    return round($bytes / 1024, 2) . ' KB';
                } else {
                    return $bytes . ' bytes';
                }
            }
            
            // Get form data
            $fullName = getPostData('fullName');
            $email = getPostData('email');
            $phone = getPostData('phone');
            $gender = getPostData('gender');
            $dob = getPostData('dob');
            $address = getPostData('address');
            $course = getPostData('course');
            $skills = isset($_POST['skills']) ? $_POST['skills'] : [];
            $resumeFile = isset($_FILES['resume']) ? $_FILES['resume'] : [];
            ?>
            
            <!-- Personal Information Section -->
            <div class="details-section">
                <h3>Personal Information</h3>
                
                <div class="detail-row">
                    <div class="detail-label">Full Name:</div>
                    <div class="detail-value"><?php echo $fullName; ?></div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Email Address:</div>
                    <div class="detail-value"><?php echo $email; ?></div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Phone Number:</div>
                    <div class="detail-value"><?php echo $phone; ?></div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Gender:</div>
                    <div class="detail-value"><?php echo $gender; ?></div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Date of Birth:</div>
                    <div class="detail-value"><?php echo $dob; ?></div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Address:</div>
                    <div class="detail-value"><?php echo nl2br($address); ?></div>
                </div>
            </div>
            
            <!-- Academic Information Section -->
            <div class="details-section">
                <h3>Academic Information</h3>
                
                <div class="detail-row">
                    <div class="detail-label">Course Selection:</div>
                    <div class="detail-value"><?php echo $course; ?></div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Skills:</div>
                    <div class="detail-value">
                        <?php if (!empty($skills)): ?>
                            <div class="skills-list">
                                <?php foreach ($skills as $skill): ?>
                                    <span class="skill-tag"><?php echo htmlspecialchars($skill); ?></span>
                                <?php endforeach; ?>
                            </div>
                        <?php else: ?>
                            <span class="no-data">N/A</span>
                        <?php endif; ?>
                    </div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Resume:</div>
                    <div class="detail-value">
                        <?php if (!empty($resumeFile['name'])): ?>
                            <div class="file-info">
                                📄 <?php echo formatFileInfo($resumeFile); ?>
                            </div>
                        <?php else: ?>
                            <span class="no-data">N/A</span>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
            
            <!-- Submission Information -->
            <div class="details-section">
                <h3>Submission Information</h3>
                
                <div class="detail-row">
                    <div class="detail-label">Submission Date:</div>
                    <div class="detail-value"><?php echo date('F j, Y'); ?></div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Submission Time:</div>
                    <div class="detail-value"><?php echo date('g:i A'); ?></div>
                </div>
                
                <div class="detail-row">
                    <div class="detail-label">Application ID:</div>
                    <div class="detail-value"><?php echo 'APP-' . strtoupper(substr(md5($email . time()), 0, 8)); ?></div>
                </div>
            </div>
            
            <!-- Timestamp -->
            <div class="timestamp">
                <p>Application submitted on <?php echo date('l, F j, Y \a\t g:i A'); ?></p>
            </div>
            
            <!-- Back Button -->
            <div class="back-button">
                <a href="index.html" class="btn-back">Go Back to Form</a>
            </div>
        </div>
        
        <footer>
            <p>&copy; 2025 Asha M – All Rights Reserved</p>
        </footer>
    </div>
    
    <script>
        // Add some interactive effects
        document.addEventListener('DOMContentLoaded', function() {
            // Add hover effects to detail rows
            const detailRows = document.querySelectorAll('.detail-row');
            detailRows.forEach(row => {
                row.addEventListener('mouseenter', function() {
                    this.style.backgroundColor = '#ffffff';
                    this.style.transform = 'translateX(5px)';
                    this.style.transition = 'all 0.3s ease';
                });
                
                row.addEventListener('mouseleave', function() {
                    this.style.backgroundColor = 'transparent';
                    this.style.transform = 'translateX(0)';
                });
            });
            
            // Add click effect to skill tags
            const skillTags = document.querySelectorAll('.skill-tag');
            skillTags.forEach(tag => {
                tag.addEventListener('click', function() {
                    this.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 200);
                });
            });
            
            // Add success animation to the page
            const container = document.querySelector('.submission-container');
            container.style.opacity = '0';
            container.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                container.style.transition = 'all 0.8s ease-out';
                container.style.opacity = '1';
                container.style.transform = 'translateY(0)';
            }, 100);
        });
    </script>
</body>
</html>



