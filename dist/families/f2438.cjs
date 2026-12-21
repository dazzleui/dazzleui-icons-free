const {createElement}=require("react");
const {LinearEditingCircleDotsVertical}=require("../icons/LinearEditingCircleDotsVertical.cjs");
const styles={linear:LinearEditingCircleDotsVertical};
function CircleDotsVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleDotsVertical=CircleDotsVertical;
