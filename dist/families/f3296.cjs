const {createElement}=require("react");
const {LinearTextFormattingLockHashtag}=require("../icons/LinearTextFormattingLockHashtag.cjs");
const styles={linear:LinearTextFormattingLockHashtag};
function LockHashtag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LockHashtag=LockHashtag;
