const {createElement}=require("react");
const {LinearEditingGridVertical}=require("../icons/LinearEditingGridVertical.cjs");
const styles={linear:LinearEditingGridVertical};
function GridVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GridVertical=GridVertical;
