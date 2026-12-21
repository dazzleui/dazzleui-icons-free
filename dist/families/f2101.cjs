const {createElement}=require("react");
const {LinearChartsChartSimpleHorizontal}=require("../icons/LinearChartsChartSimpleHorizontal.cjs");
const styles={linear:LinearChartsChartSimpleHorizontal};
function ChartSimpleHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartSimpleHorizontal=ChartSimpleHorizontal;
