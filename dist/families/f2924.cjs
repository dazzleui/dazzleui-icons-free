const {createElement}=require("react");
const {LinearMapsLocationXmark}=require("../icons/LinearMapsLocationXmark.cjs");
const styles={linear:LinearMapsLocationXmark};
function LocationXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationXmark=LocationXmark;
