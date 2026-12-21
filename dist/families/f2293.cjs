const {createElement}=require("react");
const {LinearDevicesAirpods}=require("../icons/LinearDevicesAirpods.cjs");
const styles={linear:LinearDevicesAirpods};
function Airpods({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Airpods=Airpods;
