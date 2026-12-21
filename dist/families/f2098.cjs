const {createElement}=require("react");
const {LinearChartsChartScatter3d}=require("../icons/LinearChartsChartScatter3d.cjs");
const styles={linear:LinearChartsChartScatter3d};
function ChartScatter3d({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartScatter3d=ChartScatter3d;
