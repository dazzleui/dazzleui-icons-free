const {createElement}=require("react");
const {LinearDevicesSimcard}=require("../icons/LinearDevicesSimcard.cjs");
const styles={linear:LinearDevicesSimcard};
function Simcard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Simcard=Simcard;
