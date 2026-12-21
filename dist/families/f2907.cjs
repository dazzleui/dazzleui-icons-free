const {createElement}=require("react");
const {LinearMapsGlobeAlt}=require("../icons/LinearMapsGlobeAlt.cjs");
const styles={linear:LinearMapsGlobeAlt};
function MapsGlobeAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MapsGlobeAlt=MapsGlobeAlt;
