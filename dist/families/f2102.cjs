const {createElement}=require("react");
const {LinearChartsChartSimple}=require("../icons/LinearChartsChartSimple.cjs");
const styles={linear:LinearChartsChartSimple};
function ChartSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartSimple=ChartSimple;
