const {createElement}=require("react");
const {LinearMapsTrafficLightSlow}=require("../icons/LinearMapsTrafficLightSlow.cjs");
const styles={linear:LinearMapsTrafficLightSlow};
function TrafficLightSlow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrafficLightSlow=TrafficLightSlow;
