const {createElement}=require("react");
const {LinearArrowsReply}=require("../icons/LinearArrowsReply.cjs");
const styles={linear:LinearArrowsReply};
function Reply({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Reply=Reply;
