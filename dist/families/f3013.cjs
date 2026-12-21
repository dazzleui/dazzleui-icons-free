const {createElement}=require("react");
const {LinearMoneyChartPieSimple}=require("../icons/LinearMoneyChartPieSimple.cjs");
const styles={linear:LinearMoneyChartPieSimple};
function ChartPieSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartPieSimple=ChartPieSimple;
