const {createElement}=require("react");
const {LinearArrowsArrowRight}=require("../icons/LinearArrowsArrowRight.cjs");
const styles={linear:LinearArrowsArrowRight};
function ArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowRight=ArrowRight;
