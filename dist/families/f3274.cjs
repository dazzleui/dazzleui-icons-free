const {createElement}=require("react");
const {LinearTextFormattingHashtagLock}=require("../icons/LinearTextFormattingHashtagLock.cjs");
const styles={linear:LinearTextFormattingHashtagLock};
function HashtagLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HashtagLock=HashtagLock;
