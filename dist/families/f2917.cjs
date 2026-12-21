const {createElement}=require("react");
const {LinearMapsLocationMinus}=require("../icons/LinearMapsLocationMinus.cjs");
const styles={linear:LinearMapsLocationMinus};
function LocationMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationMinus=LocationMinus;
