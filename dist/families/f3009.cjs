const {createElement}=require("react");
const {LinearMoneyChartLineDown}=require("../icons/LinearMoneyChartLineDown.cjs");
const styles={linear:LinearMoneyChartLineDown};
function ChartLineDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartLineDown=ChartLineDown;
