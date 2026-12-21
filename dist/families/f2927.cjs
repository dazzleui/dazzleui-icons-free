const {createElement}=require("react");
const {LinearMapsMapPinAlt}=require("../icons/LinearMapsMapPinAlt.cjs");
const styles={linear:LinearMapsMapPinAlt};
function MapPinAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MapPinAlt=MapPinAlt;
