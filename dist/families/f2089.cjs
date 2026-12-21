const {createElement}=require("react");
const {LinearChartsChartBullet}=require("../icons/LinearChartsChartBullet.cjs");
const styles={linear:LinearChartsChartBullet};
function ChartBullet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartBullet=ChartBullet;
