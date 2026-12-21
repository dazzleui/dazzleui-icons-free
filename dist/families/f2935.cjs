const {createElement}=require("react");
const {LinearMapsSearchPlus}=require("../icons/LinearMapsSearchPlus.cjs");
const styles={linear:LinearMapsSearchPlus};
function SearchPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SearchPlus=SearchPlus;
