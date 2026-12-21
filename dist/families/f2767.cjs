const {createElement}=require("react");
const {LinearFilmVideoFileAudio}=require("../icons/LinearFilmVideoFileAudio.cjs");
const styles={linear:LinearFilmVideoFileAudio};
function FileAudio({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileAudio=FileAudio;
