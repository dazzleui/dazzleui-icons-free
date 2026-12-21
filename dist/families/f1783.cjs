const {createElement}=require("react");
const {LinearArrowsArrowNarrowRight}=require("../icons/LinearArrowsArrowNarrowRight.cjs");
const styles={linear:LinearArrowsArrowNarrowRight};
function ArrowNarrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowRight=ArrowNarrowRight;
