const {createElement}=require("react");
const {LinearFilmVideoCloudMusic}=require("../icons/LinearFilmVideoCloudMusic.cjs");
const styles={linear:LinearFilmVideoCloudMusic};
function CloudMusic({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudMusic=CloudMusic;
