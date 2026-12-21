const {createElement}=require("react");
const {LinearChartsChartColumn}=require("../icons/LinearChartsChartColumn.cjs");
const styles={linear:LinearChartsChartColumn};
function ChartColumn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartColumn=ChartColumn;
