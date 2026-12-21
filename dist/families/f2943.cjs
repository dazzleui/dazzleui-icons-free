const {createElement}=require("react");
const {LinearMapsTrafficLightStop}=require("../icons/LinearMapsTrafficLightStop.cjs");
const styles={linear:LinearMapsTrafficLightStop};
function TrafficLightStop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrafficLightStop=TrafficLightStop;
