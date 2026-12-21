const {createElement}=require("react");
const {LinearDevicesAirpodsAlt}=require("../icons/LinearDevicesAirpodsAlt.cjs");
const styles={linear:LinearDevicesAirpodsAlt};
function AirpodsAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AirpodsAlt=AirpodsAlt;
