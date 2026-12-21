const {createElement}=require("react");
const {LinearBusinessMarker}=require("../icons/LinearBusinessMarker.cjs");
const styles={linear:LinearBusinessMarker};
function Marker({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Marker=Marker;
