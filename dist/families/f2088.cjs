const {createElement}=require("react");
const {LinearChartsChartBar}=require("../icons/LinearChartsChartBar.cjs");
const styles={linear:LinearChartsChartBar};
function ChartBar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartBar=ChartBar;
