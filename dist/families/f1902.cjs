const {createElement}=require("react");
const {LinearAutomotiveGaugeHigh}=require("../icons/LinearAutomotiveGaugeHigh.cjs");
const styles={linear:LinearAutomotiveGaugeHigh};
function GaugeHigh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GaugeHigh=GaugeHigh;
