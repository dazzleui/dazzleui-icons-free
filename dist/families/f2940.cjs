const {createElement}=require("react");
const {LinearMapsTrafficCone}=require("../icons/LinearMapsTrafficCone.cjs");
const styles={linear:LinearMapsTrafficCone};
function TrafficCone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrafficCone=TrafficCone;
