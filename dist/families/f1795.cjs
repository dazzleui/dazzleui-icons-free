const {createElement}=require("react");
const {LinearArrowsArrowSmRight}=require("../icons/LinearArrowsArrowSmRight.cjs");
const styles={linear:LinearArrowsArrowSmRight};
function ArrowSmRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSmRight=ArrowSmRight;
