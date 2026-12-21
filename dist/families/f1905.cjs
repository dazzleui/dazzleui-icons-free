const {createElement}=require("react");
const {LinearAutomotiveGauge}=require("../icons/LinearAutomotiveGauge.cjs");
const styles={linear:LinearAutomotiveGauge};
function Gauge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Gauge=Gauge;
