const {createElement}=require("react");
const {LinearArrowsArrowNarrowCircleBrokenDown}=require("../icons/LinearArrowsArrowNarrowCircleBrokenDown.cjs");
const styles={linear:LinearArrowsArrowNarrowCircleBrokenDown};
function ArrowNarrowCircleBrokenDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowCircleBrokenDown=ArrowNarrowCircleBrokenDown;
