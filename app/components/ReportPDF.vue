<template>
  <div class="!mt-8 text-center report-pdf">
    <button 
      @click="generatePDF" 
      class="inline-flex w-full md:w-auto justify-center items-center px-2 py-4 md:px-8	md:py-4 border border-[2px] border-black text-lg md:text-xl font-special-gothic text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
      :disabled="downloading"
    >
			<div v-if="downloading" class="block">
				<svg class="animate-spin -ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" 
				fill="none" viewBox="0 0 24 24">
					<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" 
					stroke-width="4"></circle>
					<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.
					373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.
					647z"></path>
				</svg>
			</div>
			<div v-else class="block">
				<span class="mr-2 text-2xl">📄</span>
			</div>
      {{ downloading ? 'Preparing PDF...' : 'Download PDF Report' }}
    </button>
  </div>
</template>
<script>
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// Import the font file
import SpecialGothicFont from '~/assets/fonts/SpecialGothicExpandedOne-Regular.ttf';
import InterFont from '~/assets/fonts/Inter-VariableFont_opsz,wght.ttf';

export default {
  name: 'ReportPDF',
  props: {
    report: {
      type: Object,
      required: true
    },
    formattedContent: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      isGenerating: false,
      // PDF styling configuration
      styles: {
        all: {
          font: 'SpecialGothicExpandedOne',
          fontSize: 12,
          textColor: '#000000'
        },
        title: {
          fontSize: 24,
          font: 'SpecialGothicExpandedOne',
          color: '#000000',
          margin: 20
        },
        subtitle: {
          fontSize: 18,
          font: 'SpecialGothicExpandedOne',
          color: '#000000',
          margin: 15
        },
        text: {
          fontSize: 12,
          font: 'InterFont',
          color: '#000000',
          margin: 10
        },
        section: {
          fontSize: 16,
          font: 'SpecialGothicExpandedOne',
          color: '#000000',
          margin: 15
        },
        // Add more styles as needed
      }
    }
  },
  methods: {
    async generatePDF() {
      this.isGenerating = true;
      try {
        const doc = new jsPDF();
        
        // Register the font
        doc.addFont(SpecialGothicFont, 'SpecialGothicExpandedOne', 'normal');
        doc.addFont(InterFont, 'InterFont', 'normal');

        // Apply global styles
        doc.setFont(this.styles.all.font);
        doc.setFontSize(this.styles.all.fontSize);
        doc.setTextColor(this.styles.all.textColor);

        // Add background color to all pages
        const addBackground = (doc) => {
          const pageWidth = doc.internal.pageSize.getWidth();
          const pageHeight = doc.internal.pageSize.getHeight();
          doc.setFillColor('#ffc900');
          doc.rect(0, 0, pageWidth, pageHeight, 'F');
        };

        // Function to add content block
        const addContentBlock = (doc, y, height) => {
          const margin = 10;
          const blockWidth = doc.internal.pageSize.getWidth() - (margin * 2);
          
          // Add shadow
          doc.setFillColor('#000000');
          doc.rect(margin + 2, y + 2, blockWidth, height, 'F');
          
          // Add white block with 2px black border
          doc.setFillColor('#ffffff');
          doc.setDrawColor('#000000');
          doc.setLineWidth(1); // 2px border width
          doc.rect(margin, y, blockWidth, height, 'FD');
          
          return margin;
        };

        // Add background to first page
        addBackground(doc);
        
        // Add report title
        doc.setFont(this.styles.title.font);
        doc.setFontSize(36);
        doc.setTextColor(this.styles.title.color);
        const titleText = `Exit Report: ${this.report.companyName}`;
        const titleWidth = doc.getStringUnitWidth(titleText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
        const titleX = (doc.internal.pageSize.getWidth() - titleWidth) / 2;
        doc.text(titleText, titleX, 20);

        // Add generation date
        doc.setFont(this.styles.text.font);
        doc.setFontSize(this.styles.text.fontSize);
        const dateText = `Generated on ${new Date(this.report.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`;
        const dateWidth = doc.getStringUnitWidth(dateText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
        const dateX = (doc.internal.pageSize.getWidth() - dateWidth) / 2;
        doc.text(dateText, dateX, 35);

        // Add company details
        doc.setFont(this.styles.subtitle.font);
        doc.setFontSize(this.styles.subtitle.fontSize);
        const overviewText = 'Company Overview';
        const overviewWidth = doc.getStringUnitWidth(overviewText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
        const overviewX = (doc.internal.pageSize.getWidth() - overviewWidth) / 2;
        doc.text(overviewText, overviewX, 55);

        // Add company data table
        const tableData = [
          ['Industry', this.report.industry],
          ['Monthly Revenue', `$${this.report.monthlyRevenue}`],
          ['Website', this.report.website || 'N/A']
        ];

        // Add optional fields if they exist
        if (this.report.userCount) tableData.push(['User/Customer Count', this.report.userCount]);
        if (this.report.growthRate) tableData.push(['Growth Rate', this.report.growthRate]);
        if (this.report.fundingStatus) tableData.push(['Funding Status', this.report.fundingStatus]);
        if (this.report.customerType) tableData.push(['Customer Type', this.report.customerType]);

        autoTable(doc, {
          startY: 65,
          margin: { left: 20, right: 20 },
          head: [['Detail', 'Value']],
          body: tableData,
          theme: 'grid',
          headStyles: {
            fillColor: '#ff26ee',
            textColor: '#ffffff',
            fontStyle: 'bold',
            fontSize: 16,
            lineColor: '#000000',
            lineWidth: 0.5,
            fontStyle: 'bold'
          },
          styles: {
            fontSize: 12,
            cellPadding: 5,
            fillColor: '#ffffff',
            textColor: '#000000',
            lineColor: '#000000',
            lineWidth: 0.5
          }
        });

        // Start new page for the content
        doc.addPage();
        addBackground(doc);
        
        // Add main content block
        const contentMargin = addContentBlock(doc, 20, doc.internal.pageSize.getHeight() - 40);

        // Add report content
        const content = this.parseHTMLContent(this.formattedContent);
        let yPosition = contentMargin + 25;
        const maxY = doc.internal.pageSize.getHeight() - 40;
        const textWidth = doc.internal.pageSize.getWidth() - (contentMargin * 2) - 20;

        content.forEach(section => {
          // Check if we need a new page
          if (yPosition > maxY) {
            doc.addPage();
            addBackground(doc);
            yPosition = 20;
            addContentBlock(doc, yPosition, doc.internal.pageSize.getHeight() - 40);
          }

          if (section.type === 'h2') {
            doc.setFont(this.styles.section.font);
            doc.setFontSize(24);
            doc.text(section.content, contentMargin + 10, yPosition);
            yPosition += 10;
          } else if (section.type === 'p') {
            doc.setFont(this.styles.text.font);
            doc.setFontSize(16);
            const lines = doc.splitTextToSize(section.content, textWidth);
            
            // Check if all lines fit on current page
            const neededSpace = lines.length * 8;
            if (yPosition + neededSpace > maxY) {
              // Calculate how many lines fit on current page
              const linesThatFit = Math.floor((maxY - yPosition) / 8);
              const currentPageLines = lines.slice(0, linesThatFit);
              const nextPageLines = lines.slice(linesThatFit);
              
              // Add lines that fit on current page
              doc.text(currentPageLines, contentMargin + 10, yPosition);
              
              // Start new page for remaining lines
              doc.addPage();
              addBackground(doc);
              yPosition = 20;
              addContentBlock(doc, yPosition, doc.internal.pageSize.getHeight() - 40);
              yPosition += 20; // Changed from 25px to 50px for overflow text
              
              // Add remaining lines
              doc.text(nextPageLines, contentMargin + 10, yPosition);
              yPosition += nextPageLines.length * 8;
            } else {
              // All lines fit on current page
              doc.text(lines, contentMargin + 10, yPosition);
              yPosition += lines.length * 8;
            }
          } else if (section.type === 'ul') {
            section.items.forEach(item => {
              // Check if we need a new page before adding list item
              if (yPosition > maxY) {
                doc.addPage();
                addBackground(doc);
                yPosition = 20;
                addContentBlock(doc, yPosition, doc.internal.pageSize.getHeight() - 40);
                yPosition += 20; // Changed from 25px to 50px for overflow text
              }

              doc.setFont(this.styles.text.font);
              doc.setFontSize(16);
              const lines = doc.splitTextToSize(item, textWidth - 10);
              
              // Check if all lines of the list item fit on current page
              const neededSpace = lines.length * 8;
              if (yPosition + neededSpace > maxY) {
                // Calculate how many lines fit on current page
                const linesThatFit = Math.floor((maxY - yPosition) / 8);
                const currentPageLines = lines.slice(0, linesThatFit);
                const nextPageLines = lines.slice(linesThatFit);
                
                // Add lines that fit on current page
                doc.text('• ' + currentPageLines[0], contentMargin + 10, yPosition);
                for (let i = 1; i < currentPageLines.length; i++) {
                  yPosition += 8;
                  doc.text(currentPageLines[i], contentMargin + 20, yPosition);
                }
                
                // Start new page for remaining lines
                doc.addPage();
                addBackground(doc);
                yPosition = 20;
                addContentBlock(doc, yPosition, doc.internal.pageSize.getHeight() - 40);
                yPosition += 20; // Changed from 25px to 50px for overflow text
                
                // Add remaining lines
                doc.text(nextPageLines[0], contentMargin + 20, yPosition);
                for (let i = 1; i < nextPageLines.length; i++) {
                  yPosition += 8;
                  doc.text(nextPageLines[i], contentMargin + 20, yPosition);
                }
                yPosition += 8;
              } else {
                // All lines fit on current page
                doc.text('• ' + lines[0], contentMargin + 10, yPosition);
                for (let i = 1; i < lines.length; i++) {
                  yPosition += 8;
                  doc.text(lines[i], contentMargin + 20, yPosition);
                }
                yPosition += 8;
              }
            });
            yPosition += 8;
          }
        });

        // Add footer with page numbers and URL
        const pageCount = doc.internal.getNumberOfPages();
        const url = `${window.location.origin}/reports/${this.report.id}`;
        
        for (let i = 1; i <= pageCount; i++) {
          doc.setPage(i);
          doc.setFontSize(8);
          
          // Add URL on the left
          doc.text(
            url,
            10,
            doc.internal.pageSize.height - 10
          );
          
          // Add page numbers on the right
          doc.text(
            `Page ${i} of ${pageCount}`,
            doc.internal.pageSize.width - 10,
            doc.internal.pageSize.height - 10,
            { align: 'right' }
          );
        }

        // Save the PDF
        doc.save(`exit-report-${this.report.companyName.toLowerCase().replace(/\s+/g, '-')}.pdf`);
      } catch (error) {
        console.error('Error generating PDF:', error);
        this.$emit('error', 'Failed to generate PDF');
      } finally {
        this.isGenerating = false;
      }
    },

    parseHTMLContent(html) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const sections = [];

      Array.from(doc.body.children).forEach(element => {
        if (element.tagName === 'H2') {
          sections.push({
            type: 'h2',
            content: element.textContent
          });
        } else if (element.tagName === 'P') {
          sections.push({
            type: 'p',
            content: element.textContent
          });
        } else if (element.tagName === 'UL') {
          const items = Array.from(element.getElementsByTagName('li')).map(li => li.textContent);
          sections.push({
            type: 'ul',
            items
          });
        }
      });

      return sections;
    }
  }
}
</script>