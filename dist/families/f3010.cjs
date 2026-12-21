const {createElement}=require("react");
const {LinearMoneyChartLine}=require("../icons/LinearMoneyChartLine.cjs");
const styles={linear:LinearMoneyChartLine};
function ChartLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartLine=ChartLine;
