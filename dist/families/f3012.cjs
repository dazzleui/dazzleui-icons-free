const {createElement}=require("react");
const {LinearMoneyChartMixed}=require("../icons/LinearMoneyChartMixed.cjs");
const styles={linear:LinearMoneyChartMixed};
function ChartMixed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartMixed=ChartMixed;
