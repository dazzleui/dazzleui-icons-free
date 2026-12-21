const {createElement}=require("react");
const {LinearAutomotiveGaugeMax}=require("../icons/LinearAutomotiveGaugeMax.cjs");
const styles={linear:LinearAutomotiveGaugeMax};
function GaugeMax({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GaugeMax=GaugeMax;
