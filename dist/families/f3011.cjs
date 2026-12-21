const {createElement}=require("react");
const {LinearMoneyChartMixedAlt}=require("../icons/LinearMoneyChartMixedAlt.cjs");
const styles={linear:LinearMoneyChartMixedAlt};
function ChartMixedAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartMixedAlt=ChartMixedAlt;
