import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-section">
          <h4>About</h4>
          <p>Weather App - Real-time weather information at your fingertips</p>
        </div>
        
        <div class="footer-section">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Weather API</a></li>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">GitHub</a></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2025 Weather App. All rights reserved. | Powered by OpenWeatherMap API</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, #1a1a1a 0%, #000000 100%);
      color: white;
      padding: 3rem 0 1rem;
      margin-top: 3rem;
    }
    
    .footer-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
      margin-bottom: 2rem;
    }
    
    .footer-section h4 {
      margin-top: 0;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }
    
    .footer-section p {
      margin: 0;
      font-size: 0.95rem;
      line-height: 1.6;
    }
    
    .footer-section ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    
    .footer-section ul li {
      margin-bottom: 0.5rem;
    }
    
    .footer-section a {
      color: white;
      text-decoration: none;
      transition: opacity 0.3s ease;
    }
    
    .footer-section a:hover {
      opacity: 0.7;
    }
    
    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      padding: 1.5rem 2rem;
      text-align: center;
      font-size: 0.9rem;
    }
    
    .footer-bottom p {
      margin: 0;
    }
    
    @media (max-width: 768px) {
      .footer-container {
        grid-template-columns: 1fr;
        gap: 1.5rem;
        padding: 0 1rem;
      }
      
      .footer-bottom {
        padding: 1rem;
      }
    }
  `]
})
export class FooterComponent {}
