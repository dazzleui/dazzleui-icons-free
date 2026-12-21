const {createElement}=require("react");
const {LinearChartsCircleQuarter}=require("../icons/LinearChartsCircleQuarter.cjs");
const styles={linear:LinearChartsCircleQuarter};
function CircleQuarter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleQuarter=CircleQuarter;
