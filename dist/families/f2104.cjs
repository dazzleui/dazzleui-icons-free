const {createElement}=require("react");
const {LinearChartsChartUserSquare}=require("../icons/LinearChartsChartUserSquare.cjs");
const styles={linear:LinearChartsChartUserSquare};
function ChartUserSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartUserSquare=ChartUserSquare;
