const {createElement}=require("react");
const {LinearChartsChartPieAlt1}=require("../icons/LinearChartsChartPieAlt1.cjs");
const styles={linear:LinearChartsChartPieAlt1};
function ChartPieAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartPieAlt1=ChartPieAlt1;
