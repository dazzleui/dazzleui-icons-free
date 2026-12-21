const {createElement}=require("react");
const {LinearMapsLocationPinLock}=require("../icons/LinearMapsLocationPinLock.cjs");
const styles={linear:LinearMapsLocationPinLock};
function LocationPinLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationPinLock=LocationPinLock;
